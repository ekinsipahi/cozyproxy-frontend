// Who is asked before Google Analytics counts a visit, and how long an answer is kept (app/data/visit-count.ts).
//   node tests/visit-count.test.mjs      (Node 22.18 or newer, no packages)
import assert from 'node:assert/strict'
import { answerToKeep, keptAnswer, mustAsk } from '../app/data/visit-count.ts'

const ask = ['Europe/Paris', 'Europe/Dublin', 'Europe/Istanbul', 'Europe/Kyiv', 'Arctic/Longyearbyen', 'Atlantic/Azores', 'Atlantic/Canary',
  'Atlantic/Reykjavik', 'Asia/Nicosia', 'Africa/Ceuta', 'Indian/Reunion', 'America/Martinique', 'America/Cayenne', 'UTC', 'Etc/GMT', 'CET', '', null, undefined]
const count = ['America/New_York', 'America/Argentina/Buenos_Aires', 'Asia/Tokyo', 'Asia/Kolkata', 'Africa/Lagos', 'Australia/Sydney',
  'Pacific/Auckland', 'Atlantic/Bermuda', 'Indian/Maldives']
for (const zone of ask) assert.equal(mustAsk(zone), true, `has to be asked: ${zone}`)
for (const zone of count) assert.equal(mustAsk(zone), false, `need not be asked: ${zone}`)

const day = new Date('2027-03-15T09:00:00Z')
const later = date => new Date(`${date}T09:00:00Z`)
assert.equal(keptAnswer(answerToKeep(true, day), later('2027-03-16')), true)
assert.equal(keptAnswer(answerToKeep(false, day), later('2027-09-14')), false)
assert.equal(keptAnswer(answerToKeep(true, day), later('2027-09-16')), undefined, 'asked again after six months')
for (const broken of [null, '', 'yes', '{', '[]', '{"count":true}', '{"count":"true","on":"2027-03-15"}', '{"count":true,"on":"never"}', '{"count":false,"on":1}']) {
  assert.equal(keptAnswer(broken, day), undefined, `not an answer: ${broken}`)
}
console.log('visit count: ok')
