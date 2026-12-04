import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const MONTHS = {
  jan: ['Jan', 'January'],
  feb: ['Feb', 'February'],
  mar: ['Mar', 'March'],
  apr: ['Apr', 'April'],
  may: ['May', 'May'],
  jun: ['Jun', 'June'],
  jul: ['Jul', 'July'],
  aug: ['Aug', 'August'],
  sep: ['Sep', 'September'],
  oct: ['Oct', 'October'],
  nov: ['Nov', 'November'],
  dec: ['Dec', 'December'],
}

const target = process.argv[2]
if (!target || !/^\d{4}\/[a-z]{3}$/.test(target)) {
  console.error('Usage: npm run new -- <YYYY/mmm>  (e.g. npm run new -- 2027/jan)')
  process.exit(1)
}

const [year, monthKey] = target.split('/')
const month = MONTHS[monthKey]
if (!month) {
  console.error(`Unknown month "${monthKey}". Expected one of: ${Object.keys(MONTHS).join(', ')}`)
  process.exit(1)
}

const [monthShort, monthLong] = month
const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const destDir = join(repoRoot, year, monthKey)
const destSlides = join(destDir, 'slides.md')

if (existsSync(destSlides)) {
  console.error(`Deck already exists: ${year}/${monthKey}/slides.md`)
  process.exit(1)
}

mkdirSync(destDir, { recursive: true })

const template = readFileSync(join(repoRoot, 'template', 'slides.md'), 'utf-8')
const rendered = template
  .replaceAll('{{YEAR}}', year)
  .replaceAll('{{MONTH_SHORT}}', monthShort)
  .replaceAll('{{MONTH_LONG}}', monthLong)

writeFileSync(destSlides, rendered)
console.log(`Created ${year}/${monthKey}/slides.md`)
console.log(`Run: npm run dev -- ${year}/${monthKey}/slides.md`)
