<script setup>
import { computed, ref, useTemplateRef, watch } from 'vue'
import SegmentedControl from '@/components/settings/SegmentedControl.vue'
import RangeSlider from '@/components/settings/RangeSlider.vue'
import SettingRow from '@/components/settings/SettingRow.vue'
import SettingNotice from '@/components/settings/SettingNotice.vue'
import {
  PHP_PER_USD,
  arrangements,
  baseSalary,
  defaults,
  lowOfferNotices,
  meetings,
  negotiateFrom,
  nightDifferentialPerHour,
  offerRange,
  overlapRange,
  rangeSpread,
  roleFocuses,
  roundTo,
  takeHome,
  teamRegions,
  teamSizes,
  terms,
} from '@/data/settings'
import { profile } from '@/data/profile'
import { availabilityLabel } from '@/data/availability'

// All amounts are PHP per month. USD is a display conversion.
const currency = ref(defaults.currency)
const arrangement = ref('remote')
const teamRegion = ref(defaults.teamRegion)
const overlapHours = ref(4)
const roleFocus = ref('full-stack')
const teamSize = ref('small')
const meetingsPerWeek = ref(4)
const takeHomeHours = ref(2)

// One rounding step of a currency, in PHP.
const stepIn = (code) => (code === 'USD' ? roundTo.USD * PHP_PER_USD : roundTo.PHP)
const roundIn = (php, code) => Math.round(php / stepIn(code)) * stepIn(code)

// Whole numbers in the given currency. Round with roundIn first.
function format(php, code = currency.value) {
  if (code === 'USD') return `$${Math.round(php / PHP_PER_USD).toLocaleString('en-US')}`
  return `₱${php.toLocaleString('en-US')}`
}

function formatShort(php) {
  if (currency.value === 'USD') {
    const usd = php / PHP_PER_USD
    return usd >= 1000 ? `$${(usd / 1000).toFixed(1)}k` : `$${Math.round(usd)}`
  }
  return `₱${php / 1000}k`
}

const find = (list, value) => list.find((option) => option.value === value)

const facts = [...terms, { label: 'Start date', value: availabilityLabel }]

// Working hours

const region = computed(() => find(teamRegions, teamRegion.value))
const nightHours = computed(() => Math.max(0, overlapHours.value - region.value.daytimeHours))

// Expected salary

const meetingsOverLimit = computed(() => Math.max(0, meetingsPerWeek.value - meetings.included))

// What moves the range. Only labels are shown, so the exact figure cannot be added up from the page.
const adjustments = computed(() => {
  const arrangementOption = find(arrangements, arrangement.value)
  const role = find(roleFocuses, roleFocus.value)
  const team = find(teamSizes, teamSize.value)
  const items = [
    { label: `${arrangementOption.label} arrangement`, amount: arrangementOption.premium },
    { label: `Night differential (${nightHours.value}h/day)`, amount: nightHours.value * nightDifferentialPerHour },
    { label: `${role.label} focus`, amount: role.premium },
    { label: team.premiumLabel, amount: team.premium },
    { label: `Meetings past ${meetings.included}/week`, amount: meetingsOverLimit.value * meetings.premiumPerMeeting },
  ]
  return items.filter((item) => item.amount > 0).map((item) => item.label)
})

// The exact figure. It is never rendered. It only goes into the email behind "Let’s negotiate".
const expected = computed(
  () =>
    baseSalary +
    find(arrangements, arrangement.value).premium +
    nightHours.value * nightDifferentialPerHour +
    find(roleFocuses, roleFocus.value).premium +
    find(teamSizes, teamSize.value).premium +
    meetingsOverLimit.value * meetings.premiumPerMeeting,
)

// Rounded in the currency on screen, so an offer is compared with the same numbers the page shows.
const lowIn = (code) => roundIn(expected.value * (1 - rangeSpread), code)
const highIn = (code) => roundIn(expected.value * (1 + rangeSpread), code)
const rangeLow = computed(() => lowIn(currency.value))
const rangeHigh = computed(() => highIn(currency.value))

const formatRange = (code) => `${format(lowIn(code), code)} – ${format(highIn(code), code)}`
const expectedRange = computed(() => formatRange(currency.value))

// The same range in the other currency.
const expectedSecondary = computed(() => `≈ ${formatRange(currency.value === 'USD' ? 'PHP' : 'USD')}`)

// Offer

const offer = ref(roundIn(defaults.offer, currency.value))

// The slider only stops on round amounts in the currency on screen.
const offerScale = computed(() => {
  const step = stepIn(currency.value)
  return { min: Math.ceil(offerRange.min / step) * step, max: Math.floor(offerRange.max / step) * step, step }
})

watch(currency, (code) => {
  const { min, max } = offerScale.value
  offer.value = Math.min(max, Math.max(min, roundIn(offer.value, code)))
})

const offerNotice = computed(() => {
  const low = lowOfferNotices.find((notice) => offer.value < notice.below)
  if (low) return low
  if (offer.value < rangeLow.value) return { tone: 'warning', text: 'This is below my range for this setup.' }
  if (offer.value < rangeHigh.value) return { tone: 'success', text: 'This is inside my range for this setup. Let’s talk.' }
  return { tone: 'success', text: 'This offer works for me. Let’s talk.' }
})

const offerMarkers = computed(() => [
  { value: rangeLow.value, label: 'Low', below: true },
  { value: rangeHigh.value, label: 'High', below: true },
])

// No button below negotiateFrom.
const offerAction = computed(() => {
  const amount = `${format(offer.value)}/month`
  if (offer.value >= rangeHigh.value) return { label: 'Let’s connect', primary: true, subject: `Job offer: ${amount}`, exact: false }
  if (offer.value >= negotiateFrom) return { label: 'Let’s negotiate', primary: false, subject: `Salary discussion: ${amount}`, exact: true }
  return null
})

// Built on click so the exact figure is not sitting in the page as a link.
const openEmail = () => {
  const action = offerAction.value
  if (!action) return
  const lines = [
    'Hi Nestor,',
    '',
    'I would like to talk about a full-time role.',
    '',
    `Offer: ${format(offer.value)}/month`,
    `Setup: ${[
      find(arrangements, arrangement.value).label,
      find(roleFocuses, roleFocus.value).label,
      find(teamSizes, teamSize.value).label,
      `${region.value.label} team, ${overlapHours.value}h overlap/day`,
    ].join(', ')}`,
  ]
  if (action.exact) {
    const php = `₱${expected.value.toLocaleString('en-US')}`
    const usd = `$${Math.round(expected.value / PHP_PER_USD).toLocaleString('en-US')}`
    lines.push(`Your exact figure for this setup: ${php}/month (about ${usd})`)
  }
  const query = `subject=${encodeURIComponent(action.subject)}&body=${encodeURIComponent(lines.join('\n'))}`
  window.location.href = `mailto:${profile.email}?${query}`
}

// Narrow screens: the bar under the form jumps to the offer.
const offerSection = useTemplateRef('offerSection')
const goToOffer = () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  offerSection.value.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
}
</script>

<template>
  <div class="page">
    <header class="intro">
      <h1>Hire me</h1>
      <p class="lead">
        Open to full-time, long-term roles at US companies whose main business isn’t software. Tell me what the role looks
        like and my expected salary range updates as you go.
      </p>
      <dl class="facts">
        <div v-for="f in facts" :key="f.label">
          <dt>{{ f.label }}</dt>
          <dd>{{ f.value }}</dd>
        </div>
      </dl>
    </header>

    <div class="layout">
      <div class="form">
        <section class="card" aria-labelledby="role-title">
          <h2 id="role-title">The role</h2>
          <SettingRow title="Work arrangement" description="Hybrid and onsite raise my range.">
            <SegmentedControl v-model="arrangement" :options="arrangements" label="Work arrangement" />
          </SettingRow>
          <SettingRow title="Role focus">
            <SegmentedControl v-model="roleFocus" :options="roleFocuses" label="Role focus" />
          </SettingRow>
          <SettingRow title="Team size">
            <SegmentedControl v-model="teamSize" :options="teamSizes" label="Team size" />
          </SettingRow>
        </section>

        <section class="card" aria-labelledby="hours-title">
          <h2 id="hours-title">Working hours</h2>
          <SettingRow title="Team timezone" :description="region.note">
            <SegmentedControl v-model="teamRegion" :options="teamRegions" label="Team timezone" />
          </SettingRow>
          <SettingRow
            title="Required overlap"
            :value="`${overlapHours}h / day`"
            description="Hours I need to be online during your team’s workday."
          >
            <template #below>
              <RangeSlider
                v-model="overlapHours"
                :min="overlapRange.min"
                :max="overlapRange.max"
                :step="overlapRange.step"
                :tone="nightHours > 0 ? 'warning' : 'accent'"
                label="Required overlap hours"
                track-as="overlap"
                :value-text="`${overlapHours} hours per day`"
              />
              <SettingNotice v-if="nightHours > 0" tone="warning">
                {{ nightHours }}h of that is at night for me. Night differential applies.
              </SettingNotice>
            </template>
          </SettingRow>
        </section>

        <section class="card" aria-labelledby="conditions-title">
          <h2 id="conditions-title">Working conditions</h2>
          <SettingRow
            title="Meetings per week"
            :value="`${meetingsPerWeek}`"
            :description="`More than ${meetings.included} a week raises my range.`"
          >
            <template #below>
              <RangeSlider
                v-model="meetingsPerWeek"
                :min="0"
                :max="meetings.max"
                label="Meetings per week"
                track-as="meetings"
              />
            </template>
          </SettingRow>
          <SettingRow title="Unpaid take-home test" :value="`${takeHomeHours}h`">
            <template #below>
              <RangeSlider
                v-model="takeHomeHours"
                :min="0"
                :max="takeHome.max"
                :tone="takeHomeHours > takeHome.warnAbove ? 'warning' : 'accent'"
                label="Unpaid take-home test hours"
                track-as="take-home"
                :value-text="`${takeHomeHours} hours`"
              />
              <SettingNotice v-if="takeHomeHours > takeHome.warnAbove" tone="warning">
                Anything past {{ takeHome.warnAbove }} hours is free consulting.
              </SettingNotice>
            </template>
          </SettingRow>
        </section>

        <!-- Narrow screens only: keeps the range in view while the form is being filled in. -->
        <div class="range-bar">
          <div>
            <span class="range-bar-label">Expected per month</span>
            <span class="range-bar-value">{{ expectedRange }}</span>
          </div>
          <button type="button" class="btn" data-cta="make-offer" data-place="range-bar" @click="goToOffer">Make an offer</button>
        </div>
      </div>

      <aside class="summary" aria-label="Salary range and offer">
        <section class="range" aria-labelledby="range-title">
          <div class="range-head">
            <h2 id="range-title">Expected salary range</h2>
            <SegmentedControl
              v-model="currency"
              class="currency"
              :options="[{ value: 'USD', label: 'USD' }, { value: 'PHP', label: 'PHP' }]"
              label="Currency"
              size="sm"
            />
          </div>
          <div aria-live="polite" aria-atomic="true">
            <p class="amount">{{ expectedRange }}</p>
            <p class="amount-sub">per month ({{ expectedSecondary }})</p>
          </div>
          <div class="movers">
            <h3>What moves my range</h3>
            <ul v-if="adjustments.length">
              <li v-for="label in adjustments" :key="label">{{ label }}</li>
            </ul>
            <p v-else>Nothing yet. This is the base of my range.</p>
          </div>
        </section>

        <section ref="offerSection" class="offer" aria-labelledby="offer-title">
          <div class="offer-head">
            <h2 id="offer-title">Your offer</h2>
            <span class="offer-value">{{ format(offer) }} <small>/ month</small></span>
          </div>
          <div>
            <!-- Keyed by currency: changing min, max and step in place makes the browser move the thumb. -->
            <RangeSlider
              :key="currency"
              v-model="offer"
              :min="offerScale.min"
              :max="offerScale.max"
              :step="offerScale.step"
              :tone="offerNotice.tone === 'success' ? 'accent' : offerNotice.tone"
              :markers="offerMarkers"
              label="Your monthly offer"
              track-as="offer"
              :value-text="`${format(offer)} per month`"
            />
            <div class="scale">
              <span>{{ formatShort(offerScale.min) }}</span>
              <span>{{ formatShort(offerScale.max) }}</span>
            </div>
          </div>
          <SettingNotice :tone="offerNotice.tone">{{ offerNotice.text }}</SettingNotice>
          <button
            v-if="offerAction"
            type="button"
            class="btn"
            :class="{ primary: offerAction.primary }"
            :data-cta="offerAction.exact ? 'negotiate' : 'connect'"
            data-place="offer"
            @click="openEmail"
          >
            {{ offerAction.label }}
          </button>
          <p class="fine">
            Before tax. ₱{{ PHP_PER_USD }} = $1.
            <template v-if="offerAction?.exact">The email includes my exact figure for this setup.</template>
          </p>
        </section>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.page {
  /* Sized to the page, not the window, because the sidebar takes part of the window. */
  container: hire / inline-size;
  max-width: var(--content-max);
  margin-inline: auto;
}
.intro {
  padding-top: 24px;
}
h1 {
  margin: 0;
  font-size: 52px;
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.04em;
}
.lead {
  max-width: 60ch;
  margin: 16px 0 0;
  font-size: 18px;
  line-height: 1.55;
  color: var(--text-muted);
  text-wrap: pretty;
}
.facts {
  margin: 36px 0 32px;
  border-block: 1px solid var(--border-dashed);
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.facts div {
  padding: 18px 24px;
}
.facts div:first-child {
  padding-left: 0;
}
.facts div + div {
  border-left: 1px solid var(--border-dashed);
}
.facts dt {
  font-size: 14px;
  color: var(--text-muted);
}
.facts dd {
  margin: 4px 0 0;
  font-size: 16px;
  font-weight: 600;
}
.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 384px;
  gap: 24px;
  align-items: start;
}
.form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.card {
  padding: 28px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}
h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.02em;
}
.card h2 {
  margin-bottom: 24px;
}
.summary {
  position: sticky;
  top: 0;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  background: var(--surface);
  overflow: hidden;
}
.range {
  padding: 24px;
  background: var(--accent);
  color: var(--on-brand);
}
.range-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.range h2 {
  font-size: 16px;
  letter-spacing: -0.01em;
}
/* The control reads these variables, so this recolors it for the green panel. */
.currency {
  --active: var(--accent-deep);
  --surface: var(--accent);
  --border: var(--on-brand-line);
  --text: var(--on-brand);
  --text-muted: var(--on-brand-muted);
  width: auto;
}
.currency :deep(:focus-visible) {
  outline-color: var(--on-brand);
}
.amount {
  margin: 20px 0 0;
  font-size: 34px;
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}
.amount-sub {
  margin: 8px 0 0;
  font-size: 14px;
  color: var(--on-brand-muted);
  font-variant-numeric: tabular-nums;
}
.movers {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid var(--on-brand-line);
  font-size: 14px;
  line-height: 1.45;
}
.movers h3 {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 600;
}
.movers p {
  margin: 0;
  color: var(--on-brand-muted);
}
.movers ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 4px;
  color: var(--on-brand-muted);
}
.movers li {
  display: flex;
  gap: 8px;
}
.movers li::before {
  content: '+' / '';
}
.offer {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.offer-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}
.offer h2 {
  font-size: 16px;
  letter-spacing: -0.01em;
}
.offer-value {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.offer-value small {
  font-size: 14px;
  font-weight: 400;
  letter-spacing: 0;
  color: var(--text-muted);
}
.scale {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-subtle);
}
.fine {
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  color: var(--text-muted);
}
.btn {
  height: 48px;
  padding: 0 20px;
  border: 1px solid var(--accent);
  border-radius: var(--radius-md);
  background: var(--surface);
  color: var(--accent);
  font-size: 16px;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.15s;
}
.btn:hover {
  background: var(--accent-soft);
}
.btn.primary {
  background: var(--accent);
  color: var(--on-brand);
}
.btn.primary:hover {
  background: var(--accent-deep);
}
.range-bar {
  display: none;
}
@container hire (max-width: 860px) {
  .layout {
    grid-template-columns: minmax(0, 1fr);
  }
  .summary {
    position: relative;
    z-index: 2;
  }
  .range-bar {
    position: sticky;
    bottom: 0;
    z-index: 1;
    height: 64px;
    /* Its height plus the gap above it. It comes to rest behind the top of the panel, so the range never shows twice. */
    margin-bottom: -88px;
    padding: 12px 12px 12px 16px;
    border-radius: var(--radius-lg);
    background: var(--accent);
    color: var(--on-brand);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  /* Keyboard focus must never land on a button hidden behind the panel. */
  .range-bar:has(:focus-visible) {
    z-index: 3;
  }
  .range-bar-label {
    display: block;
    font-size: 13px;
    color: var(--on-brand-muted);
  }
  .range-bar-value {
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.02em;
    font-variant-numeric: tabular-nums;
  }
  .range-bar .btn {
    height: 44px;
    padding: 0 14px;
    font-size: 15px;
  }
  .range-bar .btn:focus-visible {
    outline-color: var(--on-brand);
  }
}
@container hire (max-width: 560px) {
  .intro {
    padding-top: 8px;
  }
  h1 {
    font-size: 40px;
  }
  .lead {
    font-size: 17px;
  }
  .facts {
    margin-block: 28px 24px;
    grid-template-columns: minmax(0, 1fr);
  }
  .facts div {
    padding: 12px 0;
    display: flex;
    justify-content: space-between;
    gap: 16px;
  }
  .facts div + div {
    border-left: 0;
    border-top: 1px solid var(--border-dashed);
  }
  .facts dd {
    margin: 0;
    font-size: 15px;
    text-align: right;
  }
  .card,
  .range,
  .offer {
    padding: 20px;
  }
  .amount {
    font-size: 30px;
  }
}
</style>
