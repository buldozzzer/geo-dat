const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const profile = require('./cn-routing.json')

const file = path.join(__dirname, 'README.md')
const readme = fs.readFileSync(file, 'utf8')
const prefix = 'happ://routing/add/'
const payload = Buffer.from(JSON.stringify(profile)).toString('base64').replace(/=+$/, '')
const section = /### Китай\r?\n[\s\S]*?(?=\r?\n## )/
const current = readme.match(section)?.[0]
const previous = current?.match(/^happ:\/\/routing\/add\/(\S+)$/m)?.[1]
assert(previous, 'Missing China routing link in README')
const old = JSON.parse(Buffer.from(previous, 'base64'))
assert.match(profile.LastUpdated, /^\d+$/)
if (previous !== payload) {
  assert(+profile.LastUpdated > +old.LastUpdated, 'Increase LastUpdated in cn-routing.json')
}
const updated = current
  .replace(/(LastUpdated `)\d+`/, (_, label) => label + profile.LastUpdated + '`')
  .replace(prefix + previous, prefix + payload)
if (process.argv.includes('--check')) {
  assert.equal(current, updated, 'Regenerate the China routing link')
} else if (current !== updated) {
  fs.writeFileSync(file, readme.replace(section, () => updated))
}
