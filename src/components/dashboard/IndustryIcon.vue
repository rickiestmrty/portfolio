<script setup>
// Line icon beside an industry's name. name: the `icon` of its row in src/data/dashboard.js.
defineProps({ name: { type: String, required: true } })

const icons = {
  bed: ['M2 4v16', 'M2 8h18a2 2 0 0 1 2 2v10', 'M2 17h20', 'M6 8v9'],
  building: [
    'M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z',
    'M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2',
    'M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2',
    'M10 6h4', 'M10 10h4', 'M10 14h4', 'M10 18h4',
  ],
  bag: ['M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z', 'M3 6h18', 'M16 10a4 4 0 0 1-8 0'],
  tooth: [
    'M12 5.5C10.93 4.91 9.42 4 8 4 5.9 4 4 5.25 4 9c0 4.9 1.06 8.41 2.67 10.54.57.75 1.97.52 2.57-.24.4-.5.82-1.44 1.26-2.8.29-.77.89-1.5 1.5-1.5s1.21.73 1.5 1.5c.44 1.36.86 2.3 1.26 2.8.6.76 2 .99 2.57.24C18.94 17.41 20 13.9 20 9c0-3.74-1.91-5-4-5-1.42 0-2.92.91-4 1.5Z',
    'm12 5.5 1.5 1',
  ],
  trophy: [
    'M6 9H4.5a2.5 2.5 0 0 1 0-5H6', 'M18 9h1.5a2.5 2.5 0 0 0 0-5H18', 'M4 22h16',
    'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22',
    'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22',
    'M18 2H6v7a6 6 0 0 0 12 0V2Z',
  ],
}
</script>

<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path v-for="d in icons[name]" :key="d" :d="d" />
  </svg>
</template>
