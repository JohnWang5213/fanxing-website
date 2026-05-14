<template>
  <footer class="bg-dark text-gray-300">
    <div class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 class="text-white text-lg font-semibold mb-4">泛星科技有限公司</h3>
          <p class="text-sm">专注于软件开发、网页设计、小程序及定制化开发服务。</p>
        </div>
        <div>
          <h3 class="text-white text-lg font-semibold mb-4">快速链接</h3>
          <ul class="space-y-2 text-sm">
            <li><router-link to="/" class="hover:text-white transition">首页</router-link></li>
            <li><router-link to="/about" class="hover:text-white transition">关于我们</router-link></li>
            <li><router-link to="/services" class="hover:text-white transition">服务</router-link></li>
            <li><router-link to="/cases" class="hover:text-white transition">案例</router-link></li>
            <li><router-link to="/contact" class="hover:text-white transition">联系我们</router-link></li>
          </ul>
        </div>
        <div>
          <h3 class="text-white text-lg font-semibold mb-4">联系方式</h3>
          <div class="space-y-2 text-sm">
            <p>邮箱：contact@panstar.tech</p>
            <p>电话：400-888-9999</p>
            <p>地址：上海市浦东新区张江高科技园区</p>
          </div>
        </div>
      </div>
      <div class="mt-8 border-t border-gray-700 pt-8 text-center text-sm">
        <p>&copy; {{ new Date().getFullYear() }} 泛星科技有限公司. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>