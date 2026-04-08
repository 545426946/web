<template>
  <div class="bg-white text-slate-900">
    <!-- 导航栏 -->
    <Navbar />
    <!-- Header Section -->
    <section class="pt-40 pb-20 bg-slate-50 overflow-hidden relative">
      <div class="max-w-7xl mx-auto px-4 relative z-10">
        <h1 class="text-5xl font-bold mb-8 italic">专注科技，<br/>不止于解决问题。</h1>
        <p class="text-xl text-slate-500 max-w-2xl leading-relaxed">
          我们不只是一家技术公司，我们是企业在不确定性时代中最可靠的合作伙伴。通过数字化手段，我们重新定义生产关系，创造社会价值。
        </p>
      </div>
      <div class="absolute right-0 top-0 w-1/3 h-full opacity-5 pointer-events-none">
        <iconify-icon class="text-[500px]" icon="logos:pwa"></iconify-icon>
      </div>
    </section>
    <!-- Company Story -->
    <section class="py-24">
      <div class="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
        <div class="space-y-6">
          <h2 class="text-3xl font-bold">企业愿景与使命</h2>
          <div class="p-6 border-l-4 border-blue-600 bg-blue-50/50">
            <h4 class="font-bold mb-2">愿景：Vision</h4>
            <p class="text-slate-600 text-sm">成为全球最受尊敬的数字化转型赋能者。</p>
          </div>
          <div class="p-6 border-l-4 border-slate-900 bg-slate-50">
            <h4 class="font-bold mb-2">使命：Mission</h4>
            <p class="text-slate-600 text-sm">用创新的数字化技术，消除信息不对称，推动产业智能化升级。</p>
          </div>
          <p class="text-slate-500 leading-relaxed pt-4">
            自2011年成立以来，智创未来科技始终站在科技浪潮的最前沿。从最初的移动互联网开发，到如今深耕AI、云计算与数字孪生，我们始终坚持“极客精神”与“客户第一”。
          </p>
        </div>
        <div class="rounded-3xl overflow-hidden aspect-square border border-slate-100 p-4">
          <img alt="Office Culture" class="w-full h-full object-cover rounded-2xl" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/19ab0a00318b46c1817068989d88b9ff.jpg"/>
        </div>
      </div>
    </section>
    <!-- Timeline 发展历程 -->
    <section class="py-24 bg-slate-50">
      <div class="max-w-5xl mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-16">发展历程</h2>
        <div class="space-y-12 relative before:absolute before:w-px before:h-full before:bg-slate-200 before:left-8 md:before:left-1/2">
          <!-- 2026 -->
          <div class="relative flex flex-col md:flex-row items-center gap-8 group">
            <div class="hidden md:block flex-1 text-right pr-12">
              <span class="text-slate-400 font-bold text-sm tracking-widest">2026</span>
            </div>
            <div class="absolute left-8 md:static w-4 h-4 rounded-full bg-blue-600 border-4 border-white z-10"></div>
            <div class="flex-1 pl-16 md:pl-12">
              <h4 class="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">发布“泰坦感知”AI算法平台 2.0</h4>
              <p class="text-slate-500 text-sm">全面支持国产化算力加速，突破亿级参数实时处理瓶颈。</p>
            </div>
          </div>
          <!-- 2023 -->
          <div class="relative flex flex-col md:flex-row-reverse items-center gap-8 group">
            <div class="hidden md:block flex-1 text-left pl-12">
              <span class="text-slate-400 font-bold text-sm tracking-widest">2023</span>
            </div>
            <div class="absolute left-8 md:static w-4 h-4 rounded-full bg-slate-900 border-4 border-white z-10"></div>
            <div class="flex-1 text-left md:text-right pr-0 md:pr-12 pl-16 md:pl-0">
              <h4 class="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">进军数字孪生与元宇宙工业应用</h4>
              <p class="text-slate-500 text-sm">与虚幻引擎官方达成战略合作，交付首个大型城市级孪生平台。</p>
            </div>
          </div>
          <!-- 2018 -->
          <div class="relative flex flex-col md:flex-row items-center gap-8 group">
            <div class="hidden md:block flex-1 text-right pr-12">
              <span class="text-slate-400 font-bold text-sm tracking-widest">2018</span>
            </div>
            <div class="absolute left-8 md:static w-4 h-4 rounded-full bg-slate-400 border-4 border-white z-10"></div>
            <div class="flex-1 pl-16 md:pl-12">
              <h4 class="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">获得B轮 3.5 亿元融资</h4>
              <p class="text-slate-500 text-sm">成立AI实验室与云计算研发中心，全面转向产业智能化。</p>
            </div>
          </div>
          <!-- 2011 -->
          <div class="relative flex flex-col md:flex-row-reverse items-center gap-8 group">
            <div class="hidden md:block flex-1 text-left pl-12">
              <span class="text-slate-400 font-bold text-sm tracking-widest">2011</span>
            </div>
            <div class="absolute left-8 md:static w-4 h-4 rounded-full bg-slate-300 border-4 border-white z-10"></div>
            <div class="flex-1 text-left md:text-right pr-0 md:pr-12 pl-16 md:pl-0">
              <h4 class="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">智创未来科技在沪正式成立</h4>
              <p class="text-slate-500 text-sm">3位核心创始人从实验室起家，开启数字化探索之旅。</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!-- 团队介绍 -->
    <section class="py-24">
      <div class="max-w-7xl mx-auto px-4">
        <div class="mb-16 text-center">
          <h2 class="text-3xl font-bold mb-4">专家团队</h2>
          <p class="text-slate-500 max-w-xl mx-auto">汇聚全球顶尖院校与行业大厂背景的技术领军人物。</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Team 1 -->
          <div class="text-center group">
            <div class="relative w-48 h-48 mx-auto mb-6">
              <img alt="CEO" class="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500 shadow-xl" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/857dc519658a416fb399696fad3193ba.jpg"/>
              <div class="absolute bottom-0 right-4 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white border-4 border-white">
                <iconify-icon icon="ri:linkedin-fill"></iconify-icon>
              </div>
            </div>
            <h4 class="text-xl font-bold">陈志强</h4>
            <p class="text-blue-600 text-sm font-semibold mb-4 uppercase tracking-widest">Founder &amp; CEO</p>
            <p class="text-slate-400 text-xs px-4">原某国际大厂首席架构师，20年数字化转型经验。</p>
          </div>
          <!-- Team 2 -->
          <div class="text-center group">
            <div class="relative w-48 h-48 mx-auto mb-6">
              <img alt="CTO" class="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500 shadow-xl" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/6a138236d71c4e7cba8ceb7c1ad4efae.jpg"/>
              <div class="absolute bottom-0 right-4 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white border-4 border-white">
                <iconify-icon icon="ri:linkedin-fill"></iconify-icon>
              </div>
            </div>
            <h4 class="text-xl font-bold">Sarah Wang</h4>
            <p class="text-blue-600 text-sm font-semibold mb-4 uppercase tracking-widest">CTO</p>
            <p class="text-slate-400 text-xs px-4">麻省理工学院博士，主攻AI深度学习与边缘计算。</p>
          </div>
          <!-- Team 3 -->
          <div class="text-center group">
            <div class="relative w-48 h-48 mx-auto mb-6">
              <img alt="COO" class="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500 shadow-xl" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/87b98f89dad84da4833f81316294ed95.jpg"/>
              <div class="absolute bottom-0 right-4 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white border-4 border-white">
                <iconify-icon icon="ri:linkedin-fill"></iconify-icon>
              </div>
            </div>
            <h4 class="text-xl font-bold">李佳茗</h4>
            <p class="text-blue-600 text-sm font-semibold mb-4 uppercase tracking-widest">COO</p>
            <p class="text-slate-400 text-xs px-4">曾任跨国咨询公司合伙人，擅长商业模型优化与交付管理。</p>
          </div>
          <!-- Team 4 -->
          <div class="text-center group">
            <div class="relative w-48 h-48 mx-auto mb-6">
              <img alt="Chief Scientist" class="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500 shadow-xl" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/08bef4cd5b6d4d58bca2cf655bbbf6d3.jpg"/>
              <div class="absolute bottom-0 right-4 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white border-4 border-white">
                <iconify-icon icon="ri:linkedin-fill"></iconify-icon>
              </div>
            </div>
            <h4 class="text-xl font-bold">Dr. David Miller</h4>
            <p class="text-blue-600 text-sm font-semibold mb-4 uppercase tracking-widest">首席科学家</p>
            <p class="text-slate-400 text-xs px-4">斯坦福数字孪生实验室核心成员，IEEE Fellow。</p>
          </div>
        </div>
      </div>
    </section>
    <!-- Footer -->
    <footer class="bg-slate-900 text-slate-300 py-12 mt-24">
      <div class="max-w-7xl mx-auto px-4 text-center">
        <p class="text-sm font-medium">关于智创未来的更多信息，欢迎 <router-link class="text-blue-500 hover:underline" to="/contact">联系我们</router-link></p>
      </div>
    </footer>
  </div>
</template>

<script>
import Navbar from '../components/common/Navbar.vue';

export default {
  name: 'AboutView',
  components: {
    Navbar
  }
}
</script>