<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isOpen = ref(false)

const navLinks = [
  { name: '首页', path: '/' },
  { name: '关于我们', path: '/about' },
  { name: '服务', path: '/services' },
  { name: '案例', path: '/cases' },
  { name: '联系我们', path: '/contact' },
]

const isActive = (path: string) => router.currentRoute.value.path === path
</script>

<template>
  <nav class="bg-white shadow-sm sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <div class="flex items-center">
          <router-link to="/" class="flex items-center gap-2 text-2xl font-bold text-primary-600">
            <span>✨</span>
            <span>泛星科技</span>
          </router-link>
        </div>
        <!-- Desktop Menu -->
        <div class="hidden md:flex items-center space-x-8">
          <router-link v-for="link in navLinks" :key="link.path" :to="link.path" :class="[
            'text-sm font-medium transition-colors px-1 py-2',
            isActive(link.path)
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-gray-600 hover:text-primary-500'
          ]">
            {{ link.name }}
          </router-link>
        </div>
        <!-- Mobile Menu Button -->
        <div class="md:hidden flex items-center">
          <button @click="isOpen = !isOpen" class="text-gray-500 hover:text-primary-600 focus:outline-none">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path v-if="!isOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16" />
              <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
    <!-- Mobile Menu -->
    <div v-if="isOpen" class="md:hidden">
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
        <router-link v-for="link in navLinks" :key="link.path" :to="link.path" @click="isOpen = false" :class="[
          'block px-3 py-2 rounded-md text-base font-medium',
          isActive(link.path)
            ? 'text-primary-600 bg-primary-50'
            : 'text-gray-600 hover:bg-gray-50'
        ]">
          {{ link.name }}
        </router-link>
      </div>
    </div>
  </nav>
</template>