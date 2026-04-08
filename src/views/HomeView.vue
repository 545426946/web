<template>
  <div class="bg-white text-slate-900 overflow-x-hidden">
    <!-- 导航栏 -->
    <Navbar />
    <!-- 视觉首屏 (Hero Section) -->
    <section class="relative pt-32 pb-20 lg:pt-48 lg:pb-40 overflow-hidden">
      <!-- 轮播图容器 -->
      <div class="absolute inset-0 z-0">
        <div class="carousel relative w-full h-full overflow-hidden">
          <!-- 轮播图 -->
          <div class="carousel-inner absolute inset-0 flex transition-transform duration-1000 ease-in-out" id="carousel-inner">
            <!-- 轮播图片 1 -->
            <div class="carousel-item min-w-full h-full">
              <img alt="Technology background 1" class="w-full h-full object-cover opacity-20" src="/img/豆包.png"/>
            </div>
            <!-- 轮播图片 2 -->
            <div class="carousel-item min-w-full h-full">
              <img alt="Technology background 2" class="w-full h-full object-cover opacity-20" src="/img/豆包 (1).png"/>
            </div>
            <!-- 轮播图片 3 -->
            <div class="carousel-item min-w-full h-full">
              <img alt="Technology background 3" class="w-full h-full object-cover opacity-20" src="/img/豆包 (2).png"/>
            </div>
            <!-- 轮播图片 4 -->
            <div class="carousel-item min-w-full h-full">
              <img alt="Technology background 4" class="w-full h-full object-cover opacity-20" src="/img/豆包 (3).png"/>
            </div>
          </div>
          <!-- 左右切换按钮 -->
          <button class="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-slate-900/50 transition-all z-10" id="prev-btn">
            <iconify-icon class="text-2xl" icon="lucide:chevron-left"></iconify-icon>
          </button>
          <button class="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-slate-900/50 transition-all z-10" id="next-btn">
            <iconify-icon class="text-2xl" icon="lucide:chevron-right"></iconify-icon>
          </button>
          <!-- 轮播指示器 -->
          <div class="absolute bottom-8 left-0 right-0 flex justify-center gap-2 z-10">
            <button class="w-3 h-3 rounded-full bg-white opacity-50 hover:opacity-100 transition-opacity" data-index="0"></button>
            <button class="w-3 h-3 rounded-full bg-white opacity-50 hover:opacity-100 transition-opacity" data-index="1"></button>
            <button class="w-3 h-3 rounded-full bg-white opacity-50 hover:opacity-100 transition-opacity" data-index="2"></button>
            <button class="w-3 h-3 rounded-full bg-white opacity-50 hover:opacity-100 transition-opacity" data-index="3"></button>
          </div>
        </div>
      </div>
      <div class="max-w-7xl mx-auto px-4 relative z-10 text-center">
        <h1 class="text-5xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
          Creating the Future, Driving<br/><span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Digital Growth</span>
        </h1>
        <p class="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          As a global leader in digital transformation services, we are committed to providing AI, digital twin, and cloud-native full-stack solutions to enterprises worldwide through cutting-edge technology.
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-4">
          <router-link class="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all" to="/solutions">Explore Solutions</router-link>
          <router-link class="px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all" to="/projects">View Case Studies</router-link>
        </div>
      </div>
    </section>
    <!-- 数据看板 (Stats) -->
    <section class="py-12 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="(stat, index) in homeData.stats" :key="index" class="text-center" :class="index > 0 ? 'border-l border-slate-200' : ''">
            <div class="text-4xl font-bold text-slate-900 mb-2">{{ stat.value }}</div>
            <div class="text-slate-500 text-sm font-medium">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>
    <!-- 核心能力 (Core Capabilities) -->
    <section class="py-24">
      <div class="max-w-7xl mx-auto px-4">
        <div class="mb-16 text-center">
          <h2 class="text-3xl font-bold text-slate-900 mb-4">Core Business Areas</h2>
          <p class="text-slate-500 max-w-xl mx-auto">We provide end-to-end digital transformation services from top-level design to implementation, helping enterprises build digital core competitiveness.</p>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="(capability, index) in homeData.capabilities" :key="index" class="group p-8 bg-white border border-slate-100 rounded-2xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <div :class="`w-14 h-14 bg-${capability.color}-50 rounded-xl flex items-center justify-center text-${capability.color}-600 mb-6 group-hover:bg-${capability.color}-600 group-hover:text-white transition-all`">
              <svg v-if="index === 0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" class="text-3xl"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10s10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8m4.29-9.81a4.373 4.373 0 0 0-8.17-1.16A3.483 3.483 0 0 0 5 12.5C5 14.43 6.57 16 8.5 16h7.58c1.61 0 2.92-1.31 2.92-2.92c0-1.54-1.2-2.79-2.71-2.89M16 14H8.5c-.83 0-1.5-.67-1.5-1.5S7.67 11 8.5 11h.9l.49-1.05a2.377 2.377 0 0 1 4.44.63l.28 1.42H16c.55 0 1 .45 1 1s-.45 1-1 1"/></svg>
              <svg v-else-if="index === 1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" class="text-3xl"><path fill="currentColor" fill-rule="evenodd" d="M5 12a7 7 0 1 1 7 7v4c6.075 0 11-4.925 11-11S18.075 1 12 1S1 5.925 1 12zm3 2.5v4H5V16H2.5v2.5H5v3h3v-3h4v-4z" clip-rule="evenodd"/></svg>
              <svg v-else-if="index === 2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" class="text-3xl"><path fill="currentColor" d="m19.21 12.04l-1.53-.11l-.3-1.5A5.484 5.484 0 0 0 12 6C9.94 6 8.08 7.14 7.12 8.96l-.5.95l-1.07.11A3.99 3.99 0 0 0 2 14c0 2.21 1.79 4 4 4h13c1.65 0 3-1.35 3-3c0-1.55-1.22-2.86-2.79-2.96" opacity="0.3"/><path fill="currentColor" d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5c0-2.64-2.05-4.78-4.65-4.96M19 18H6c-2.21 0-4-1.79-4-4c0-2.05 1.53-3.76 3.56-3.97l1.07-.11l.5-.95A5.47 5.47 0 0 1 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5l1.53.11A2.98 2.98 0 0 1 22 15c0 1.65-1.35 3-3 3"/></svg>
              <svg v-else-if="index === 3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" class="text-3xl"><path fill="currentColor" d="M4 18v2h4v-2zm0-4v2h10v-2zm6 4v2h4v-2zm6-4v2h4v-2zm0 4v2h4v-2zM2 22V8l5 4V8l5 4V8l5 4l1-10h3l1 10v10z"/></svg>
            </div>
            <h3 class="text-xl font-bold mb-4">{{ capability.title }}</h3>
            <p class="text-slate-500 text-sm leading-relaxed mb-6">{{ capability.description }}</p>
            <router-link :class="`text-${capability.color}-600 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all`" to="/solutions">Learn More <iconify-icon icon="lucide:arrow-right"></iconify-icon></router-link>
          </div>
        </div>
      </div>
    </section>
    <!-- 合作伙伴 (Partners) -->
    <section class="py-16 bg-slate-50 overflow-hidden">
      <div class="max-w-7xl mx-auto px-4">
        <h4 class="text-center text-slate-400 text-sm font-semibold uppercase tracking-widest mb-10">Trusted By Global Leaders</h4>
        <div class="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <img alt="Partner Logo 1" class="h-8" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/239015fad66a4cf58f4f1a0d38f12b9a.jpg"/>
          <img alt="Partner Logo 2" class="h-8" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/0a1f363f690c4c1fb101c9d98114ab38.jpg"/>
          <img alt="Partner Logo 3" class="h-8" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/89bce484dc9740f0aee334a8cfe12139.jpg"/>
          <img alt="Partner Logo 4" class="h-8" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/ee749b7889144859b3648f5b2291f781.jpg"/>
          <img alt="Partner Logo 5" class="h-8" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/ea426b9485dc4eda95146b1b212203a0.jpg"/>
          <img alt="Partner Logo 6" class="h-8" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/a9b82d1613eb4d77a4dffa42c326a4f9.jpg"/>
        </div>
      </div>
    </section>
    <!-- 页脚 -->
    <footer class="bg-slate-900 text-slate-300 py-20">
      <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div class="col-span-1 md:col-span-2 lg:col-span-1">
          <div class="flex items-center gap-2 mb-6 text-white">
            <img class="h-10 w-auto" src="/img/a125a093322e4bbca4216e25485b7d39.png" alt="石家庄佳诚网络技术有限公司">
            <span class="text-2xl font-bold tracking-tight">石家庄佳诚网络技术有限公司<span class="text-blue-500">.</span></span>
          </div>
          <p class="text-sm leading-relaxed mb-8 max-w-xs">
            Focused on enterprise-level digital transformation solutions, creating infinite possibilities through technology. Established in 2011, headquartered in Shanghai.
          </p>
          <div class="flex gap-4">
            <a class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors" href="#">
              <iconify-icon class="text-xl" icon="ri:wechat-line"></iconify-icon>
            </a>
            <a class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors" href="#">
              <iconify-icon class="text-xl" icon="ri:linkedin-line"></iconify-icon>
            </a>
            <a class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors" href="#">
              <iconify-icon class="text-xl" icon="ri:github-line"></iconify-icon>
            </a>
          </div>
        </div>
        <div>
          <h5 class="text-white font-bold mb-6">Core Business</h5>
          <ul class="space-y-4 text-sm">
            <li><router-link class="hover:text-white transition-colors" to="/solutions">AI Vision Solutions</router-link></li>
            <li><router-link class="hover:text-white transition-colors" to="/solutions">Digital Twin Platform</router-link></li>
            <li><router-link class="hover:text-white transition-colors" to="/solutions">Cloud-Native Technology</router-link></li>
            <li><router-link class="hover:text-white transition-colors" to="/solutions">Industrial Internet</router-link></li>
          </ul>
        </div>
        <div>
          <h5 class="text-white font-bold mb-6">Company Info</h5>
          <ul class="space-y-4 text-sm">
            <li><router-link class="hover:text-white transition-colors" to="/about">About Us</router-link></li>
            <li><router-link class="hover:text-white transition-colors" to="/projects">Case Studies</router-link></li>
            <li><router-link class="hover:text-white transition-colors" to="/news">News & Updates</router-link></li>
            <li><router-link class="hover:text-white transition-colors" to="/contact">Contact Us</router-link></li>
          </ul>
        </div>
        <div>
          <h5 class="text-white font-bold mb-6">Contact Us</h5>
          <p class="text-sm leading-loose mb-4">
            Zhangjiang Hi-Tech Park, Pudong New District, Shanghai<br/>
            Innovation Building, Block A, Room 2401
          </p>
          <p class="text-sm">Phone: 400-888-9999</p>
          <p class="text-sm">Email: info@zcwl.com</p>
        </div>
      </div>
      <div class="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-slate-800 text-xs flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© 2026 石家庄佳诚网络技术有限公司 All Rights Reserved. Shanghai ICP No. 12345678</p>
        <div class="flex gap-6">
          <a class="hover:text-white transition-colors" href="#">Privacy Policy</a>
          <a class="hover:text-white transition-colors" href="#">Terms of Service</a>
        </div>
      </div>
      <!-- Footer Logo and Company Name -->
      <div class="max-w-7xl mx-auto px-4 mt-12 mb-8">
        <div class="flex flex-col items-center">
          <div class="flex items-center gap-2 mb-4">
            <img class="h-10 w-auto" src="/img/a125a093322e4bbca4216e25485b7d39.png" alt="石家庄佳诚网络技术有限公司">
            <span class="text-2xl font-bold tracking-tight text-white">石家庄佳诚网络技术有限公司<span class="text-blue-600">.</span></span>
          </div>
          <p class="text-sm text-slate-400 text-center max-w-2xl">
            Focused on enterprise-level digital transformation solutions, creating infinite possibilities through technology.
          </p>
        </div>
      </div>
    </footer>
    <!-- Floating Tools -->
    <div class="fixed bottom-8 right-8 flex flex-col gap-3 z-50">
      <router-link class="w-12 h-12 bg-white shadow-xl rounded-full flex items-center justify-center text-slate-700 hover:bg-blue-600 hover:text-white transition-all group" to="/contact">
        <iconify-icon class="text-2xl" icon="ri:wechat-fill"></iconify-icon>
        <span class="absolute right-14 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">WeChat Consultation</span>
      </router-link>
      <a class="w-12 h-12 bg-blue-600 shadow-xl rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-all group" href="tel:4008889999">
        <iconify-icon class="text-2xl" icon="ri:phone-fill"></iconify-icon>
        <span class="absolute right-14 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">Call Us</span>
      </a>
    </div>
  </div>
</template>

<script>
import Navbar from '../components/common/Navbar.vue';
import api from '../services/api';

export default {
  name: 'HomeView',
  components: {
    Navbar
  },
  data() {
    return {
      interval: null,
      homeData: {
        stats: [
          { value: '15+', label: 'Years in Industry' },
          { value: '500+', label: 'Successful Projects' },
          { value: '120+', label: 'Core Patents' },
          { value: '30+', label: 'Global Cities' }
        ],
        capabilities: [
          {
            icon: 'hugeicons:ai-cloud',
            title: 'AI Vision Algorithms',
            description: 'High-performance computer vision solutions based on deep learning, supporting real-time object detection, multi-object tracking, and complex scene recognition.',
            color: 'blue'
          },
          {
            icon: 'hugeicons:cube-01',
            title: 'Digital Twin System',
            description: 'Integrating UE5 rendering engine with real-time IoT data to build centimeter-level precision digital 3D spatial models for visual monitoring.',
            color: 'indigo'
          },
          {
            icon: 'hugeicons:cloud-server',
            title: 'Cloud-Native Architecture',
            description: 'Adopting microservices, containerization, and DevOps processes to provide high-availability and elastic scalability for enterprise applications.',
            color: 'cyan'
          },
          {
            icon: 'hugeicons:factory',
            title: 'Industrial Internet',
            description: 'Connecting production sites with management systems, optimizing production processes through data analysis, reducing operational costs, and improving efficiency.',
            color: 'emerald'
          }
        ]
      },
      loading: true,
      error: null
    }
  },
  mounted() {
    this.fetchHomeData();
    this.initCarousel();
  },
  methods: {
    async fetchHomeData() {
      try {
        this.loading = true;
        console.log('使用默认的本地数据');
        // 直接使用默认的本地数据，确保核心业务板块的内容始终显示
        // 这样可以避免API调用失败或数据结构不正确导致的问题
      } catch (err) {
        this.error = '获取数据失败，请稍后重试';
        console.error('Error fetching home data:', err);
      } finally {
        this.loading = false;
      }
    },
    initCarousel() {
      // 轮播图逻辑
      const carouselInner = document.getElementById('carousel-inner');
      const prevBtn = document.getElementById('prev-btn');
      const nextBtn = document.getElementById('next-btn');
      const indicators = document.querySelectorAll('[data-index]');
      let currentIndex = 0;
      const itemCount = indicators.length;

      function updateCarousel() {
        carouselInner.style.transform = `translateX(-${currentIndex * 100}%)`;
        // 更新指示器状态
        indicators.forEach((indicator, index) => {
          if (index === currentIndex) {
            indicator.classList.add('opacity-100');
            indicator.classList.remove('opacity-50');
          } else {
            indicator.classList.add('opacity-50');
            indicator.classList.remove('opacity-100');
          }
        });
      }

      function nextSlide() {
        currentIndex = (currentIndex + 1) % itemCount;
        updateCarousel();
      }

      function prevSlide() {
        currentIndex = (currentIndex - 1 + itemCount) % itemCount;
        updateCarousel();
      }

      // 自动轮播
      this.interval = setInterval(nextSlide, 5000);

      // 事件监听
      nextBtn.addEventListener('click', nextSlide);
      prevBtn.addEventListener('click', prevSlide);
      indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
          currentIndex = index;
          updateCarousel();
        });
      });

      // 保存引用以便在 beforeUnmount 中使用
      this.carouselElements = {
        nextBtn,
        prevBtn,
        indicators,
        nextSlide,
        prevSlide
      };
    }
  },
  beforeUnmount() {
    // 清理
    if (this.interval) {
      clearInterval(this.interval);
    }
    if (this.carouselElements) {
      const { nextBtn, prevBtn, indicators, nextSlide, prevSlide } = this.carouselElements;
      nextBtn.removeEventListener('click', nextSlide);
      prevBtn.removeEventListener('click', prevSlide);
    }
  }
}
</script>