<script setup lang="ts">
import Hero from '../components/Hero.vue'
import ServiceCard from '../components/ServiceCard.vue'

const services = [
  { icon: '💻', title: '软件开发', description: '定制化企业级应用开发，从前端到后端一站式服务。' },
  { icon: '🎨', title: '网页设计', description: '现代感UI/UX设计，响应式布局，极致用户体验。' },
  { icon: '📱', title: '小程序开发', description: '微信、支付宝等多平台小程序开发与运营。' },
  { icon: '⚙️', title: '定制化开发', description: '根据您独特的需求量身打造解决方案。' },
]

const cases = [
  { title: '某科技企业内部管理系统', desc: '提升30%运营效率', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&auto=format&fit=crop' },
  { title: '某电商平台移动端', desc: '月活用户200万+', img: 'https://images.unsplash.com/photo-1563986768609-322da13575f2?w=400&auto=format&fit=crop' },
  { title: '某教育机构小程序', desc: '上线首月获客5万+', img: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&auto=format&fit=crop' },
]
</script>

<template>
  <div>
    <Hero />

    <!-- 服务简介 -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-bold text-dark">核心服务</h2>
        <p class="mt-4 text-muted max-w-2xl mx-auto">我们提供全栈式数字解决方案，覆盖从设计到开发的全流程。</p>
        <div class="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <ServiceCard v-for="s in services" :key="s.title" v-bind="s" />
        </div>
      </div>
    </section>

    <!-- 案例展示 -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-bold text-dark">精选案例</h2>
        <p class="mt-4 text-muted">我们用技术帮助客户实现增长。</p>
        <div class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="c in cases" :key="c.title" class="group relative rounded-xl overflow-hidden shadow-md">
            <img :src="c.img" alt="案例"
              class="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300" />
            <div
              class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6">
              <h3 class="text-white font-semibold text-lg">{{ c.title }}</h3>
              <p class="text-gray-200 text-sm">{{ c.desc }}</p>
            </div>
          </div>
        </div>
        <div class="mt-10">
          <router-link to="/cases" class="text-primary-600 font-medium hover:underline">查看全部案例 →</router-link>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-20 bg-primary-600 text-white text-center">
      <h2 class="text-3xl font-bold">准备好开启您的数字升级了吗？</h2>
      <p class="mt-4 max-w-xl mx-auto text-primary-100">立即联系我们，获取免费咨询，让我们一起打造卓越的产品。</p>
      <router-link to="/contact"
        class="mt-8 inline-block bg-white text-primary-700 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition">
        免费咨询
      </router-link>
    </section>
</div></template>