<script setup lang="ts">
const cases = [
  { title: '电商平台重构', category: 'Web开发', desc: '将旧有系统迁移至微服务，性能提升300%', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&auto=format&fit=crop' },
  { title: '在线教育SaaS', category: '小程序', desc: '支持实时互动与智能排课，服务10万+学员', img: 'https://images.unsplash.com/photo-1610484826967-09c5720778c7?w=500&auto=format&fit=crop' },
  { title: '医疗管理系统', category: '定制开发', desc: '集成电子病历与智能分诊，提升就诊效率', img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=500&auto=format&fit=crop' },
  { title: '品牌官网设计', category: '网页设计', desc: '现代化企业门户，访问量增长150%', img: 'https://images.unsplash.com/photo-1467232004584-a241de8cfb7f?w=500&auto=format&fit=crop' },
]
</script>

<template>
  <div class="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-16">
      <h1 class="text-4xl font-extrabold text-dark">客户案例</h1>
      <p class="mt-4 text-muted">每个项目都是我们与技术伙伴共同成长的见证。</p>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
      <div v-for="c in cases" :key="c.title"
        class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
        <img :src="c.img" alt="案例" class="w-full h-48 object-cover" />
        <div class="p-6">
          <span class="text-sm text-primary-600 font-semibold">{{ c.category }}</span>
          <h3 class="text-xl font-bold text-dark mt-1">{{ c.title }}</h3>
          <p class="text-muted mt-2">{{ c.desc }}</p>
        </div>
      </div>
    </div>
  </div>
</template>