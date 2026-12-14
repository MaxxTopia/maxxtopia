import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { AIMMAXER_QA_ENTRIES, answerAimmaxerQuestion } from './aimmaxer-qa-content.mjs'

const replyText = AIMMAXER_QA_ENTRIES.flatMap((entry) => [
  entry.title,
  ...(Array.isArray(entry.description) ? entry.description : [entry.description]),
]).filter(Boolean).join('\n')

assert.doesNotMatch(replyText, /\bdiggy\b/i)

const workerText = await readFile(new URL('../aimmaxer-qa-worker/worker.js', import.meta.url), 'utf8')
assert.doesNotMatch(workerText, /\bdiggy\b/i)

const expectedRoutes = [
  ['why is my fps 0', 'troubleshooting-fps'],
  ['fps drops when targets appear', 'troubleshooting-performance'],
  ['the preview bar covers view', 'troubleshooting-preview'],
  ['remote play disconnected when I armed controller transport', 'troubleshooting-remote-play'],
  ['L2 R2 X drops the jump input', 'troubleshooting-controller'],
  ['self mask not saving', 'troubleshooting-self-mask'],
  ['triggerbot shoots behind', 'troubleshooting-trigger'],
  ['hardware makcu still says remote play', 'troubleshooting-device-route'],
]

for (const [question, expectedId] of expectedRoutes) {
  assert.equal(answerAimmaxerQuestion(question).id, expectedId, question)
}

console.log(`Aimmaxer QA content safeguards: ok (${AIMMAXER_QA_ENTRIES.length} entries; no name leakage)`)
