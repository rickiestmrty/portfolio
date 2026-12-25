<script setup>
import { computed, ref } from 'vue'

// Playable demo: the double booking that made me build Go Overbooked (see its case study).
// Family B can be dragged, moved with the arrow keys, or placed with the button.
// The two families are real. The other bookings are there so only one room is free.
const DAYS = ['Fri', 'Sat', 'Sun', 'Mon']
const BAR = 30
const ROOMS = [
  { name: 'Room 1', height: 44, taken: { from: 1, to: 3 } },
  { name: 'Room 2', height: 72 },
  { name: 'Room 3', height: 44, taken: { from: 4, to: 5 } },
  { name: 'Room 4', height: 44, taken: { from: 2, to: 5 } },
]
const HOME = 1
const FREE = 2

const tops = ROOMS.map((_, i) => ROOMS.slice(0, i).reduce((sum, r) => sum + r.height, 0))
const centered = (i) => tops[i] + (ROOMS[i].height - BAR) / 2
const FAMILY_A_TOP = tops[HOME] + 7
const FAMILY_B_TOP = tops[HOME] + ROOMS[HOME].height - BAR - 7

const roomRows = ROOMS.map((r) => `${r.height}px`).join(' ')

const solved = ref(false)
const refused = ref(null)
const drag = ref(null)
// A drag ends with a click event on the same button. This keeps it from counting as a press.
let dragged = false

const roomAt = (y) => tops.findIndex((top, i) => y >= top && y < top + ROOMS[i].height)

const overRoom = computed(() =>
  drag.value ? roomAt(FAMILY_B_TOP + drag.value.y + BAR / 2) : -1,
)

const familyB = computed(() => {
  const top = solved.value ? centered(FREE) : FAMILY_B_TOP
  const { x, y } = drag.value ?? { x: 0, y: 0 }
  const tilt = solved.value ? 0 : -1.6
  return { top: `${FAMILY_B_TOP}px`, transform: `translate(${x}px, ${top - FAMILY_B_TOP + y}px) rotate(${tilt}deg)` }
})

const tryRoom = (i) => {
  if (solved.value || i === HOME || !ROOMS[i]) return
  if (i === FREE) {
    solved.value = true
    refused.value = null
  } else {
    refused.value = ROOMS[i].name
  }
}

const onDown = (e) => {
  dragged = false
  if (solved.value || e.button !== 0) return
  e.currentTarget.setPointerCapture(e.pointerId)
  drag.value = { startX: e.clientX, startY: e.clientY, x: 0, y: 0 }
}
const onMove = (e) => {
  if (!drag.value) return
  const { startX, startY } = drag.value
  const y = e.clientY - startY
  if (Math.hypot(e.clientX - startX, y) > 4) dragged = true
  // The dates are fixed, so the bar only gives a little sideways.
  drag.value = { startX, startY, x: (e.clientX - startX) * 0.12, y }
}
const onUp = () => {
  if (!drag.value) return
  const room = overRoom.value
  drag.value = null
  if (dragged) tryRoom(room)
}
const onCancel = () => (drag.value = null)
const onPress = () => {
  if (!dragged) tryRoom(FREE)
  dragged = false
}

const reset = () => {
  solved.value = false
  refused.value = null
}

const status = computed(() => {
  if (solved.value) return { title: 'Both families have a room.', text: 'Go Overbooked does this before the guests arrive.' }
  if (refused.value) return { title: `${refused.value} is taken on those nights.`, text: 'One room is free. Try another.' }
  return { title: 'Room 2 is booked twice.', text: 'Drag Family B to a free room.' }
})
</script>

<template>
  <section class="story" aria-labelledby="story-title">
    <div class="copy">
      <h2 id="story-title">Two families, one room.<br />Can you fix it?</h2>
      <p>
        In Holy Week 2023, two families arrived at my family’s guesthouse for the same room. Both had paid. That is why I
        built Go Overbooked.
      </p>
    </div>

    <div class="desk" :class="{ solved }">
      <header class="desk-head">
        <h3>Holy Week 2023</h3>
        <span class="desk-tag">Reenactment</span>
      </header>

      <div class="board">
        <div class="days" aria-hidden="true">
          <span></span>
          <span v-for="d in DAYS" :key="d">{{ d }}</span>
        </div>
        <div class="rooms" :style="{ gridTemplateRows: roomRows }">
          <div
            v-for="(room, i) in ROOMS"
            :key="room.name"
            class="room"
            :class="{ clash: i === HOME && !solved, over: i === overRoom && i !== HOME }"
          >
            <span class="room-name">{{ room.name }}</span>
          </div>

          <div class="bars">
            <template v-for="(room, i) in ROOMS" :key="room.name">
              <span
                v-if="room.taken"
                class="bar taken"
                :style="{ top: `${centered(i)}px`, '--from': room.taken.from - 1, '--span': room.taken.to - room.taken.from }"
              >
                Booked
              </span>
            </template>
            <span
              class="bar family-a"
              :style="{ top: `${solved ? centered(HOME) : FAMILY_A_TOP}px`, '--from': 0, '--span': 3 }"
            >
              Family A <span class="paid">Paid</span>
            </span>
            <button
              type="button"
              class="bar family-b"
              :class="{ dragging: drag }"
              :style="{ ...familyB, '--from': 0, '--span': 3 }"
              :aria-label="solved ? 'Family B, paid, now in Room 3' : 'Family B, paid, also in Room 2. Move to a free room.'"
              :aria-disabled="solved"
              @pointerdown="onDown"
              @pointermove="onMove"
              @pointerup="onUp"
              @pointercancel="onCancel"
              @click="onPress"
              @keydown.up.prevent="tryRoom(HOME - 1)"
              @keydown.down.prevent="tryRoom(HOME + 1)"
            >
              <svg v-if="!solved" class="grip" width="8" height="14" viewBox="0 0 8 14" fill="currentColor" aria-hidden="true"><circle cx="2" cy="2" r="1.3" /><circle cx="6" cy="2" r="1.3" /><circle cx="2" cy="7" r="1.3" /><circle cx="6" cy="7" r="1.3" /><circle cx="2" cy="12" r="1.3" /><circle cx="6" cy="12" r="1.3" /></svg>
              Family B <span class="paid">Paid</span>
            </button>
          </div>
        </div>
      </div>

      <footer class="desk-foot">
        <p class="status" role="status">
          <strong>{{ status.title }}</strong>
          <span>{{ status.text }}</span>
        </p>
        <div class="desk-actions">
          <RouterLink v-if="solved" to="/projects/go-overbooked" class="desk-btn primary">See the software</RouterLink>
          <button type="button" class="desk-btn" @click="solved ? reset() : tryRoom(FREE)">
            {{ solved ? 'Reset' : 'Fix it for me' }}
          </button>
        </div>
      </footer>
    </div>
  </section>
</template>

<style scoped>
.story {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  align-items: center;
  gap: 32px 64px;
}
.copy {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
h2 {
  margin: 0;
  font-size: 34px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.025em;
  text-wrap: balance;
}
.copy p {
  margin: 0;
  max-width: 52ch;
  font-size: 16px;
  line-height: 1.55;
  color: var(--text-muted);
  text-wrap: pretty;
}
.desk {
  --label-w: 68px;
  position: relative;
  border-radius: 16px;
  background: var(--surface);
  color: var(--text);
  box-shadow: 0 20px 40px -24px rgba(24, 24, 27, 0.35), 0 0 0 1px rgba(24, 24, 27, 0.06);
}
.desk-head {
  padding: 14px 18px;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.desk-tag {
  font-size: 12px;
  color: var(--text-subtle);
}
h3 {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
}
.board {
  padding: 0 18px;
  /* A drag that misses the bar should not select text. */
  user-select: none;
}
.days {
  height: 30px;
  display: grid;
  grid-template-columns: var(--label-w) repeat(4, minmax(0, 1fr));
  align-items: center;
  font-size: 12px;
  color: var(--text-subtle);
}
.rooms {
  position: relative;
  display: grid;
}
.room {
  margin-inline: -18px;
  padding-inline: 18px;
  border-top: 1px solid var(--border-soft);
  display: flex;
  align-items: center;
  transition: background 0.2s;
}
.room.clash {
  background: var(--danger-soft);
}
.room.over {
  background: var(--active);
}
.room-name {
  font-size: 13px;
  font-weight: 500;
}
.bars {
  position: absolute;
  inset: 0 0 0 var(--label-w);
  /* Only the bars take the pointer. */
  pointer-events: none;
}
.bar {
  position: absolute;
  left: calc(var(--from) * 25% + 2px);
  width: calc(var(--span) * 25% - 4px);
  height: 30px;
  padding: 0 10px;
  border: 0;
  border-radius: 7px;
  font-size: 13px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  overflow: hidden;
}
.taken {
  background: var(--active);
  color: var(--text-subtle);
}
.family-a {
  background: var(--brand-myconsumables);
  color: var(--on-brand);
  transition: top 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.family-b {
  background: var(--status-pending);
  color: var(--on-brand);
  box-shadow: 0 0 0 2px var(--surface), 0 6px 14px -4px rgba(24, 24, 27, 0.4);
  cursor: grab;
  pointer-events: auto;
  touch-action: none;
  transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 0.2s;
}
.family-b:hover {
  box-shadow: 0 0 0 2px var(--surface), 0 10px 20px -4px rgba(24, 24, 27, 0.5);
}
.family-b.dragging {
  cursor: grabbing;
  transition: none;
}
.solved .family-b {
  cursor: default;
  box-shadow: none;
}
.paid {
  margin-left: auto;
  font-size: 12px;
  font-weight: 400;
}
.grip {
  flex-shrink: 0;
  opacity: 0.8;
}
.desk-foot {
  /* Tall enough for the longest message, so solving it does not move the page. */
  min-height: 92px;
  padding: 14px 18px;
  border-top: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px 16px;
}
.status {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 13px;
  line-height: 1.4;
  color: var(--text-muted);
}
.status strong {
  font-size: 14px;
  font-weight: 600;
  color: var(--danger);
}
.solved .status strong {
  color: var(--accent);
}
.desk-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}
.desk-btn {
  height: 36px;
  padding: 0 14px;
  border: 1px solid var(--border-dashed);
  border-radius: var(--radius-sm);
  background: var(--surface);
  color: var(--text);
  font-size: 13px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.desk-btn:hover {
  background: var(--hover);
}
.desk-btn.primary {
  border-color: var(--accent);
  background: var(--accent);
  color: var(--on-brand);
}
.desk-btn.primary:hover {
  border-color: var(--accent-deep);
  background: var(--accent-deep);
}
@media (max-width: 1100px) {
  .story {
    grid-template-columns: minmax(0, 1fr);
  }
  .desk {
    max-width: 560px;
  }
}
@media (max-width: 960px) {
  h2 {
    font-size: 28px;
  }
}
@media (max-width: 560px) {
  .desk {
    --label-w: 56px;
  }
  .taken {
    padding: 0 8px;
  }
  .desk-foot {
    flex-direction: column;
    align-items: stretch;
  }
  .status {
    min-height: 60px;
  }
  .desk-btn {
    height: 44px;
    flex: 1;
    justify-content: center;
  }
}
@media (prefers-reduced-motion: reduce) {
  .family-a,
  .family-b {
    transition: none;
  }
}
</style>
