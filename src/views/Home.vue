<template>
  <div class="home">
    <!-- Top Bar -->
    <div class="topbar">
      <h2 class="topbar-title">门户与体验层</h2>
    </div>

    <!-- Cards Grid -->
    <main class="grid-container">
      <CaseCard
        v-for="card in cases"
        :key="card.id"
        :card="card"
      />
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import CaseCard from '../components/CaseCard.vue'
import { cases } from '../data/cases.js'

const industryCount = computed(() => {
  const set = new Set()
  cases.forEach(c => {
    if (c.tags['行业']) {
      c.tags['行业'].forEach(t => set.add(t))
    }
  })
  return set.size
})
</script>

<style scoped>
.home {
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

.topbar-stats {
  display: flex;
  gap: 16px;
}

.stat-chip {
  display: flex;
  align-items: baseline;
  gap: 6px;
  padding: 6px 16px;
  background: #f1f5f9;
  border-radius: 8px;
}

.stat-num {
  font-size: 20px;
  font-weight: 700;
  color: #2dd4bf;
}

.stat-txt {
  font-size: 13px;
  color: #64748b;
}

/* Grid */
.grid-container {
  padding: 28px 32px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 22px;
  flex: 1;
}
</style>