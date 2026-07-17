<template>
  <PageLayout :title="data.title" :modules="data.modules" :columns="data.columns" />
</template>
<script setup>
import PageLayout from '../components/PageLayout.vue'
import { pages } from '../data/modules.js'
const data = pages['model-catalog']
</script>