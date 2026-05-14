<template>
  <div class="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
    <div>
      <h1 class="text-4xl font-extrabold text-dark">联系我们</h1>
      <p class="mt-4 text-muted">我们很乐意听取您的意见。请填写表格或通过以下方式取得联系。</p>
      <div class="mt-8 space-y-6">
        <div class="flex items-center gap-3">
          <span class="text-2xl">📧</span>
          <span class="text-gray-600">contact@panstar.tech</span>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-2xl">📞</span>
          <span class="text-gray-600">400-888-9999</span>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-2xl">📍</span>
          <span class="text-gray-600">上海市浦东新区张江高科技园区</span>
        </div>
      </div>
    </div>
    <div>
      <form class="space-y-5 bg-gray-50 p-8 rounded-xl shadow-md">
        <div>
          <label class="block text-sm font-medium text-gray-700">姓名</label>
          <input type="text"
            class="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-primary-500 focus:border-primary-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">邮箱</label>
          <input type="email"
            class="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-primary-500 focus:border-primary-500" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">消息</label>
          <textarea rows="4"
            class="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-primary-500 focus:border-primary-500"></textarea>
        </div>
        <button type="submit"
          class="w-full bg-primary-600 text-white font-semibold py-3 rounded-lg hover:bg-primary-700 transition">
          发送消息
        </button>
      </form>
  </div>
</div></template>