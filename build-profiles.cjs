const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')

const repo = 'buldozzzer/geo-dat'
const github = 'https://github.com/' + repo
const cdn = 'https://cdn.jsdelivr.net/gh/' + repo + '@main/'
const variants = [
  { id: 'base', dir: '', title: 'Базовая сборка' },
  { id: 'ru', dir: 'ru/', title: 'Россия' },
  { id: 'cn', dir: 'cn/', title: 'Китай' }
]
const files = ['geoip.dat', 'geosite.dat']
const read = file => fs.readFileSync(path.join(__dirname, file))
const moscowTime = new Intl.DateTimeFormat('ru-RU', {
  timeZone: 'Europe/Moscow',
  day: '2-digit', month: '2-digit', year: 'numeric',
  hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
})

// Derive the three release tags from the same six files in CI and in the README.
const hash = createHash('sha256')
for (const { dir } of variants) {
  for (const file of files) {
    const bytes = read(dir + file)
    assert(bytes.length > 0, dir + file)
    hash.update(createHash('sha256').update(bytes).digest())
  }
}
const version = 'geodata-' + hash.digest('hex').slice(0, 16)
if (process.argv.includes('--version')) {
  console.log(version)
  process.exit(0)
}

const markdown = read('README.md').toString()
const nl = markdown.includes('\r\n') ? '\r\n' : '\n'
const downloads = [
  '| Сборка | Файл | jsDelivr | GitHub Releases | GitHub Raw |',
  '| --- | --- | --- | --- | --- |'
]
let updated = markdown
for (const { id, dir, title } of variants) {
  const tag = version + '-' + id
  const profile = JSON.parse(read(dir + 'routing.json'))
  assert.match(profile.LastUpdated, /^\d+$/)
  assert.equal(profile.Geoipurl, cdn + dir + files[0])
  assert.equal(profile.Geositeurl, cdn + dir + files[1])
  for (const file of files) {
    const location = dir + file
    const release = github + '/releases/download/' + tag + '/' + file
    const raw = 'https://raw.githubusercontent.com/' + repo + '/main/' + location
    downloads.push('| [' + title + '](' + github + '/releases/tag/' + tag + ') | ' +
      '[' + location + '](' + location + ') | [Скачать](' + cdn + location + ') | ' +
      '[Скачать](' + release + ') | [Скачать](' + raw + ') |')
  }

  const section = new RegExp('^### ' + title + '\\r?\\n[\\s\\S]*?(?=^##+ )', 'm')
  const current = markdown.match(section)?.[0]
  const previous = current?.match(/^happ:\/\/routing\/add\/(\S+)$/m)?.[1]
  assert(previous, 'Missing routing link for ' + title)
  const payload = Buffer.from(JSON.stringify(profile)).toString('base64').replace(/=+$/, '')
  if (payload !== previous) {
    const old = JSON.parse(Buffer.from(previous, 'base64'))
    assert(+profile.LastUpdated > +old.LastUpdated, 'Increase LastUpdated in ' + dir + 'routing.json')
  }
  const date = moscowTime.format(Number(profile.LastUpdated) * 1000)
  const header = '**Обновлён ' + date + ' МСК** · LastUpdated `' + profile.LastUpdated + '`'
  const decoded = [
    '<details>',
    '<summary>Показать содержимое Base64 в формате JSON</summary>',
    '',
    '```json',
    JSON.stringify(profile, null, 2).replaceAll('\n', nl),
    '```',
    '',
    '</details>'
  ].join(nl)
  const next = current
    .replace(/^(\[Профиль в JSON\]\([^)]+\) · ).*$/m, (_, link) => link + header)
    .replace(previous, payload)
    .replace(/<!-- decoded -->[\s\S]*?<!-- \/decoded -->/, () =>
      ['<!-- decoded -->', decoded, '<!-- /decoded -->'].join(nl))
  assert(next.includes(header) && next.includes(decoded), 'Missing profile markup for ' + title)
  updated = updated.replace(section, () => next)
}

const table = /<!-- downloads -->[\s\S]*?<!-- \/downloads -->/
assert(table.test(markdown))
updated = updated.replace(table, () => ['<!-- downloads -->', ...downloads, '<!-- /downloads -->'].join(nl))
if (process.argv.includes('--check')) {
  assert(updated === markdown, 'Regenerate README with node build-profiles.cjs')
} else if (updated !== markdown) {
  fs.writeFileSync(path.join(__dirname, 'README.md'), updated)
}
