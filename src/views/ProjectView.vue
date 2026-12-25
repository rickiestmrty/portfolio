<script setup>
import { computed } from 'vue'
import PlaceholderPage from '@/components/PlaceholderPage.vue'
import GoOverbookedView from '@/views/GoOverbookedView.vue'
import AtCapacityView from '@/views/AtCapacityView.vue'
import EvStreamView from '@/views/EvStreamView.vue'
import MyConsumablesView from '@/views/MyConsumablesView.vue'
import DerderArsolonView from '@/views/DerderArsolonView.vue'
import { findProject } from '@/data/projects'

const props = defineProps({ slug: { type: String, required: true } })
const project = computed(() => findProject(props.slug))
</script>

<template>
  <GoOverbookedView v-if="project?.slug === 'go-overbooked'" :project="project" />
  <AtCapacityView v-else-if="project?.slug === 'at-capacity'" :project="project" />
  <EvStreamView v-else-if="project?.slug === 'evstream'" :project="project" />
  <MyConsumablesView v-else-if="project?.slug === 'myconsumables'" :project="project" />
  <DerderArsolonView v-else-if="project?.slug === 'derder-arsolon-dental'" :project="project" />
  <PlaceholderPage v-else-if="project" section="Use Cases" :title="project.name" />
  <PlaceholderPage v-else section="Use Cases" title="Not found">
    <div>This page does not exist.</div>
  </PlaceholderPage>
</template>
