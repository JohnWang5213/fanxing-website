<script setup lang="ts">
defineProps<{
  icon: string
  title: string
  description: string
}>()
</script>

<template>
  <div class="p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100">
    <div class="text-3xl mb-4">{{ icon }}</div>
    <h3 class="text-xl font-semibold text-dark mb-2">{{ title }}</h3>
    <p class="text-muted">{{ description }}</p>
  </div>
</template>