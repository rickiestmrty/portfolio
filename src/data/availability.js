import { parseIso } from '../utils/dates.js'
import { noticePeriodDays } from './settings.js'

// The single place the start date lives. The dashboard, the Hire me page and the page descriptions read it.
export const availableFrom = '2026-11-12'

const availableFromLabel = parseIso(availableFrom).toLocaleDateString('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

// Once the start date has passed, the notice period is what still matters.
export const availabilityLabel =
  parseIso(availableFrom) > new Date()
    ? `Available from ${availableFromLabel}`
    : `Available with ${noticePeriodDays} days’ notice`
