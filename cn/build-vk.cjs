const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

// Keep the original protobuf Domain messages, including full/domain and attributes.
function* fields(buf) {
  let pos = 0
  function number() {
    let value = 0
    for (let shift = 0; shift < 53 && pos < buf.length; shift += 7) {
      const b = buf[pos++]
      value += (b & 127) * 2 ** shift
      if (b < 128) return value
    }
    throw Error('Invalid GeoSite varint')
  }
  while (pos < buf.length) {
    const start = pos
    const tag = number()
    let value
    if (tag % 8 === 0) value = number()
    else {
      assert.equal(tag % 8, 2, 'Unexpected GeoSite wire type')
      const length = number()
      assert(pos + length <= buf.length, 'Truncated GeoSite field')
      value = buf.subarray(pos, pos + length)
      pos += length
    }
    yield { id: tag >> 3, value, raw: buf.subarray(start, pos) }
  }
}

function categories(buf) {
  const result = new Map()
  for (const field of fields(buf)) {
    assert.equal(field.id, 1)
    const code = fields(field.value).next().value
    assert.equal(code.id, 1)
    const name = code.value.toString()
    assert(!result.has(name), 'Duplicate category ' + name)
    result.set(name, field)
  }
  return result
}

function domains(group) {
  const entries = new Map()
  for (const { id, value, raw } of fields(group.value)) {
    if (id !== 2) continue
    const domain = Object.fromEntries(Array.from(fields(value), f => [f.id, f.value]))
    assert([2, 3].includes(domain[1]), 'Expected domain or full host')
    const host = domain[2].toString().toLowerCase()
    const key = (domain[1] === 2 ? 'domain:' : 'full:') + host
    assert(!entries.has(key), 'Duplicate rule ' + key)
    entries.set(key, { host, raw })
  }
  return entries
}

function withVK(base, source) {
  const groups = categories(source)
  assert(groups.has('VK') && groups.has('MAILRU-GROUP'), 'Source needs VK and MAILRU-GROUP')
  const vk = domains(groups.get('VK'))
  // Only select VK names within this curated group. Other categories contain
  // unrelated names starting with "vk". Retain both shared video CDNs.
  for (const [key, item] of domains(groups.get('MAILRU-GROUP'))) {
    if (vk.has(key)) continue
    if (/(^|\.)vk/.test(item.host) || ['mycdn.me', 'okcdn.ru'].includes(item.host)) {
      vk.set(key, item)
    }
  }
  for (const host of ['vk.com', 'vkvideo.ru', 'vkcdnservice.com', 'vkuservideo.net', 'mycdn.me', 'okcdn.ru']) {
    assert(vk.has('domain:' + host), 'Missing VK rule for ' + host)
  }
  const payload = Buffer.concat([Buffer.from('\x0a\x02VK'), ...Array.from(vk.values(), v => v.raw)])
  const header = [10]
  let n = payload.length
  while (n >= 128) {
    header.push((n & 127) | 128)
    n >>>= 7
  }
  header.push(n)
  const other = categories(base)
  assert(other.has('CN'), 'Expected cn/geosite.dat')
  other.delete('VK')
  return Buffer.concat([...Array.from(other.values(), v => v.raw), Buffer.from(header), payload])
}

function listVK(data) {
  const vk = categories(data).get('VK')
  assert(vk, 'Missing VK category')
  return [...domains(vk).keys()].sort().join('\n') + '\n'
}

module.exports = { withVK, listVK }

if (require.main === module) {
  const file = path.join(__dirname, 'geosite.dat')
  const list = path.join(__dirname, 'vk.txt')
  const check = process.argv.includes('--check')
  const source = process.argv.slice(2).find(arg => arg !== '--check')
  assert(source || check, 'Usage: node cn/build-vk.cjs geosite.dat [--check]')
  const original = fs.readFileSync(file)
  const data = source ? withVK(original, fs.readFileSync(source)) : original
  const text = listVK(data)
  if (check) {
    assert(original.equals(data), 'Rebuild VK in cn/geosite.dat')
    assert.equal(fs.readFileSync(list, 'utf8').replaceAll('\r\n', '\n'), text)
    const profile = require('./routing.json')
    assert(profile.ProxySites.includes('geosite:vk'))
    assert.equal(profile.RouteOrder, 'proxy-block-direct')
    const { rules } = require('./xray-routing.json').routing
    const first = rules.find(rule => rule.domain || rule.ip)
    assert.equal(first.outboundTag, 'proxy')
    assert.deepEqual(first.domain, ['geosite:vk'])
    const blocks = rules.filter(rule => rule.outboundTag === 'block')
    for (const tag of ['geosite:category-ads', 'geosite:category-ads-all']) {
      assert(profile.BlockSites.includes(tag) && blocks.some(rule => rule.domain?.includes(tag)), tag)
    }
    assert(profile.BlockIp.includes('geoip:ads') && blocks.some(rule => rule.ip?.includes('geoip:ads')))

    // Happ selects chunks from the routing profile, even for a separate Xray JSON.
    const tags = new Set(['DirectSites', 'DirectIp', 'ProxySites', 'ProxyIp', 'BlockSites', 'BlockIp']
      .flatMap(key => profile[key]))
    const groups = {
      geosite: categories(data),
      geoip: categories(fs.readFileSync(path.join(__dirname, 'geoip.dat')))
    }
    const required = new Set(rules.flatMap(rule => [...(rule.domain || []), ...(rule.ip || [])]))
    for (const tag of required) {
      const [kind, code] = tag.split(':')
      if (kind !== 'geosite' && kind !== 'geoip') continue
      assert(groups[kind].has(code.toUpperCase()), 'Missing database category ' + tag)
      assert(profile.UseChunkFiles === 'false' || tags.has(tag), 'Happ would omit ' + tag)
    }
  } else {
    if (!original.equals(data)) fs.writeFileSync(file, data)
    fs.writeFileSync(list, text)
  }
  console.log('VK rules:', text.trim().split('\n').length)
}
