<template>
  <div class="page">
    <div class="topbar">
      <h2 class="topbar-title">{{ title }}</h2>
    </div>
    <main :class="['grid-container', gridClass]">
      <ModuleCard
        v-for="mod in modules"
        :key="mod.name"
        :module="mod"
      />
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import ModuleCard from '../components/ModuleCard.vue'

const props = defineProps({
  title: { type: String, required: true },
  modules: { type: Array, required: true },
  columns: { type: Number, default: 3 }
})

const gridClass = computed(() => {
  if (props.columns === 2) return 'grid-2col'
  if (props.columns === 1) return 'grid-1col'
  return 'grid-3col'
})
</script>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f0f2f5;
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 32px;
  background: #fff;
  border-bottom: 1px solid #e8ecf1;
}

.topbar-title {
  font-size: 20px;
  font-weight: 700;
  color: #1e293b;
}

.grid-container {
  padding: 28px 32px;
  display: grid;
  gap: 22px;
  flex: 1;
}

.grid-3col {
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
}

.grid-2col {
  grid-template-columns: repeat(auto-fill, minmax(420px, 1fr));
}

.grid-1col {
  grid-template-columns: 1fr;
  max-width: 720px;
}
</style>