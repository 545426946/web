<template>
  <div class="bg-white text-slate-900">
    <!-- 导航栏 -->
    <Navbar />
    <!-- Header Section -->
    <section class="pt-40 pb-20 bg-slate-50 overflow-hidden relative">
      <div class="max-w-7xl mx-auto px-4 relative z-10">
        <h1 class="text-5xl font-bold mb-8 italic">Focus on Technology,<br/>Beyond Problem-Solving.</h1>
        <p class="text-xl text-slate-500 max-w-2xl leading-relaxed">
          We are not just a technology company; we are the most reliable partner for businesses in an era of uncertainty. Through digital means, we redefine production relationships and create social value.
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
          <h2 class="text-3xl font-bold">Corporate Vision & Mission</h2>
          <div class="p-6 border-l-4 border-blue-600 bg-blue-50/50">
            <h4 class="font-bold mb-2">Vision</h4>
            <p class="text-slate-600 text-sm">To become the world's most respected enabler of digital transformation.</p>
          </div>
          <div class="p-6 border-l-4 border-slate-900 bg-slate-50">
            <h4 class="font-bold mb-2">Mission</h4>
            <p class="text-slate-600 text-sm">To eliminate information asymmetry and drive industrial intelligence upgrading through innovative digital technology.</p>
          </div>
          <p class="text-slate-500 leading-relaxed pt-4">
            Since its establishment in 2011, 智创未来科技 has always been at the forefront of technological trends. From initial mobile internet development to today's deep focus on AI, cloud computing, and digital twins, we have consistently upheld the "geek spirit" and "customer first" principle.
          </p>
        </div>
        <div class="rounded-3xl overflow-hidden aspect-square border border-slate-100 p-4">
          <img alt="Office Culture" class="w-full h-full object-cover rounded-2xl" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/19ab0a00318b46c1817068989d88b9ff.jpg"/>
        </div>
      </div>
    </section>
    <!-- Timeline Development History -->
    <section class="py-24 bg-slate-50">
      <div class="max-w-5xl mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-16">Development History</h2>
        <div class="space-y-12 relative before:absolute before:w-px before:h-full before:bg-slate-200 before:left-8 md:before:left-1/2">
          <!-- 2026 -->
          <div class="relative flex flex-col md:flex-row items-center gap-8 group">
            <div class="hidden md:block flex-1 text-right pr-12">
              <span class="text-slate-400 font-bold text-sm tracking-widest">2026</span>
            </div>
            <div class="absolute left-8 md:static w-4 h-4 rounded-full bg-blue-600 border-4 border-white z-10"></div>
            <div class="flex-1 pl-16 md:pl-12">
              <h4 class="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">Launched "Titan Perception" AI Algorithm Platform 2.0</h4>
              <p class="text-slate-500 text-sm">Fully supports domestic computing acceleration, breaking through the bottleneck of real-time processing of 100 million parameters.</p>
            </div>
          </div>
          <!-- 2023 -->
          <div class="relative flex flex-col md:flex-row-reverse items-center gap-8 group">
            <div class="hidden md:block flex-1 text-left pl-12">
              <span class="text-slate-400 font-bold text-sm tracking-widest">2023</span>
            </div>
            <div class="absolute left-8 md:static w-4 h-4 rounded-full bg-slate-900 border-4 border-white z-10"></div>
            <div class="flex-1 text-left md:text-right pr-0 md:pr-12 pl-16 md:pl-0">
              <h4 class="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">Entered Digital Twin and Metaverse Industrial Applications</h4>
              <p class="text-slate-500 text-sm">Established strategic cooperation with Unreal Engine, delivered the first large-scale city-level twin platform.</p>
            </div>
          </div>
          <!-- 2018 -->
          <div class="relative flex flex-col md:flex-row items-center gap-8 group">
            <div class="hidden md:block flex-1 text-right pr-12">
              <span class="text-slate-400 font-bold text-sm tracking-widest">2018</span>
            </div>
            <div class="absolute left-8 md:static w-4 h-4 rounded-full bg-slate-400 border-4 border-white z-10"></div>
            <div class="flex-1 pl-16 md:pl-12">
              <h4 class="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">Secured Series B Funding of 350 Million Yuan</h4>
              <p class="text-slate-500 text-sm">Established AI laboratory and cloud computing R&D center, fully transitioning to industrial intelligence.</p>
            </div>
          </div>
          <!-- 2011 -->
          <div class="relative flex flex-col md:flex-row-reverse items-center gap-8 group">
            <div class="hidden md:block flex-1 text-left pl-12">
              <span class="text-slate-400 font-bold text-sm tracking-widest">2011</span>
            </div>
            <div class="absolute left-8 md:static w-4 h-4 rounded-full bg-slate-300 border-4 border-white z-10"></div>
            <div class="flex-1 text-left md:text-right pr-0 md:pr-12 pl-16 md:pl-0">
              <h4 class="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">智创未来科技 Officially Established in Shanghai</h4>
              <p class="text-slate-500 text-sm">Three core founders started from the laboratory, embarking on a digital exploration journey.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!-- Team Introduction -->
    <section class="py-24">
      <div class="max-w-7xl mx-auto px-4">
        <div class="mb-16 text-center">
          <h2 class="text-3xl font-bold mb-4">Expert Team</h2>
          <p class="text-slate-500 max-w-xl mx-auto">Bringing together technology leaders with backgrounds from top global universities and industry giants.</p>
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
            <h4 class="text-xl font-bold">Chen Zhiqiang</h4>
            <p class="text-blue-600 text-sm font-semibold mb-4 uppercase tracking-widest">Founder &amp; CEO</p>
            <p class="text-slate-400 text-xs px-4">Former chief architect at an international tech giant with 20 years of digital transformation experience.</p>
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
            <p class="text-slate-400 text-xs px-4">PhD from MIT, specializing in AI deep learning and edge computing.</p>
          </div>
          <!-- Team 3 -->
          <div class="text-center group">
            <div class="relative w-48 h-48 mx-auto mb-6">
              <img alt="COO" class="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition-all duration-500 shadow-xl" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/87b98f89dad84da4833f81316294ed95.jpg"/>
              <div class="absolute bottom-0 right-4 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white border-4 border-white">
                <iconify-icon icon="ri:linkedin-fill"></iconify-icon>
              </div>
            </div>
            <h4 class="text-xl font-bold">Li Jiaming</h4>
            <p class="text-blue-600 text-sm font-semibold mb-4 uppercase tracking-widest">COO</p>
            <p class="text-slate-400 text-xs px-4">Former partner at a multinational consulting firm, specialized in business model optimization and delivery management.</p>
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
            <p class="text-blue-600 text-sm font-semibold mb-4 uppercase tracking-widest">Chief Scientist</p>
            <p class="text-slate-400 text-xs px-4">Core member of Stanford Digital Twin Lab, IEEE Fellow.</p>
          </div>
        </div>
      </div>
    </section>
    <!-- Footer -->
    <footer class="bg-slate-900 text-slate-300 py-12 mt-24">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex flex-col items-center mb-8">
          <div class="flex items-center gap-2 mb-4">
            <img class="h-10 w-auto" src="/img/a125a093322e4bbca4216e25485b7d39.png" alt="石家庄佳诚网络技术有限公司">
            <span class="text-2xl font-bold tracking-tight text-white">石家庄佳诚网络技术有限公司<span class="text-blue-600">.</span></span>
          </div>
          <p class="text-sm text-slate-400 text-center max-w-2xl">
            Focused on enterprise-level digital transformation solutions, creating infinite possibilities through technology.
          </p>
        </div>
        <div class="text-center">
          <p class="text-sm font-medium">For more information about 石家庄佳诚网络技术有限公司, please <router-link class="text-blue-500 hover:underline" to="/contact">contact us</router-link></p>
        </div>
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