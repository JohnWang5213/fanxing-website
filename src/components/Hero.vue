<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
  <section class="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white overflow-hidden">
    <div class="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
      <div class="md:w-1/2 space-y-6">
        <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight">
          用技术驱动创新<br />
          <span class="text-primary-200">让数字未来成为现实</span>
        </h1>
        <p class="text-lg text-primary-100 max-w-lg">
          泛星科技致力于为企业提供高质量的软件开发、网页设计、小程序开发及定制化解决方案，助力业务数字化转型。
        </p>
        <div class="flex gap-4">
          <button @click="router.push('/services')"
            class="bg-white text-primary-700 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-50 transition">
            了解更多
          </button>
          <button @click="router.push('/contact')"
            class="border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition">
            联系我们
          </button>
        </div>
      </div>
      <div class="md:w-1/2 mt-12 md:mt-0 flex justify-center">
        <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&auto=format&fit=crop" alt="团队协作"
          class="rounded-xl shadow-2xl w-full max-w-md" />
      </div>
    </div>
    <div class="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/10 to-transparent"></div>
  </section>
</template>