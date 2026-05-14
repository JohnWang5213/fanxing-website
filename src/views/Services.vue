<script setup lang="ts">
import ServiceCard from '../components/ServiceCard.vue'

const allServices = [
  { icon: '💻', title: '企业级软件开发', description: '基于微服务架构的定制化系统，涵盖CRM、ERP、OA等。' },
  { icon: '🎨', title: 'UI/UX设计', description: '用户研究与交互设计，打造符合品牌调性的视觉界面。' },
  { icon: '📱', title: '移动应用开发', description: '原生与跨平台App开发，覆盖iOS及Android。' },
  { icon: '🧩', title: '小程序开发', description: '微信、支付宝、抖音等小程序全栈开发与服务。' },
  { icon: '⚡', title: '性能优化', description: '现有系统性能审计与优化，提升加载速度与稳定性。' },
  { icon: '🔧', title: '技术支持与维护', description: '7x24小时运维支持，保障业务连续性。' },
]
</script>

<template>
  <div class="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-16">
      <h1 class="text-4xl font-extrabold text-dark">我们的服务</h1>
      <p class="mt-4 text-muted max-w-2xl mx-auto">从概念到交付，我们提供全方位技术解决方案。</p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      <ServiceCard v-for="s in allServices" :key="s.title" v-bind="s" />
    </div>
  </div>
</template>