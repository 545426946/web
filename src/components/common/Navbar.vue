<template>
  <nav class="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-20 items-center">
        <div class="flex items-center gap-2">
          <img class="h-10 w-auto" src="/img/a125a093322e4bbca4216e25485b7d39.png" alt="石家庄佳诚网络技术有限公司">
          <router-link class="text-2xl font-bold tracking-tight text-slate-900 hover:opacity-80 transition-opacity" to="/">石家庄佳诚网络技术有限公司<span class="text-blue-600">.</span></router-link>
        </div>
        <div class="hidden md:flex space-x-8 text-sm font-medium">
          <router-link class="text-slate-600 hover:text-blue-600 transition-colors" :class="{ 'text-blue-600': $route.name === 'home' }" to="/">Home</router-link>
          <router-link class="text-slate-600 hover:text-blue-600 transition-colors" :class="{ 'text-blue-600': $route.name === 'solutions' }" to="/solutions">Services & Technology</router-link>
          <router-link class="text-slate-600 hover:text-blue-600 transition-colors" :class="{ 'text-blue-600': $route.name === 'projects' }" to="/projects">Case Studies</router-link>
          <router-link class="text-slate-600 hover:text-blue-600 transition-colors" :class="{ 'text-blue-600': $route.name === 'about' }" to="/about">About Us</router-link>
          <router-link class="text-slate-600 hover:text-blue-600 transition-colors" :class="{ 'text-blue-600': $route.name === 'news' }" to="/news">News & Insights</router-link>
        </div>
        <div class="hidden md:block">
          <router-link class="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold" to="/contact">Contact Us</router-link>
        </div>
        <!-- 移动端菜单按钮 -->
        <div class="md:hidden">
          <button class="text-slate-900 focus:outline-none">
            <iconify-icon class="text-2xl" icon="lucide:menu"></iconify-icon>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navbar'
}
</script>