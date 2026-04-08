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
          智造未来，驱动<br/><span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">数字化全面增长</span>
        </h1>
        <p class="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          作为全球领先的数字化转型服务商，我们致力于通过前沿技术，为全球企业提供AI、数字孪生及云原生全栈解决方案。
        </p>
        <div class="flex flex-col sm:flex-row justify-center gap-4">
          <router-link class="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all" to="/solutions">探索解决方案</router-link>
          <router-link class="px-8 py-4 bg-white border border-slate-200 text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-all" to="/projects">查看项目案例</router-link>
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
          <h2 class="text-3xl font-bold text-slate-900 mb-4">核心业务板块</h2>
          <p class="text-slate-500 max-w-xl mx-auto">我们提供从顶层设计到落地实施的全链路数字化转型服务，助力企业构建数字化核心竞争力。</p>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="(capability, index) in homeData.capabilities" :key="index" class="group p-8 bg-white border border-slate-100 rounded-2xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
            <div :class="`w-14 h-14 bg-${capability.color}-50 rounded-xl flex items-center justify-center text-${capability.color}-600 mb-6 group-hover:bg-${capability.color}-600 group-hover:text-white transition-all`">
              <iconify-icon class="text-3xl" :icon="capability.icon"></iconify-icon>
            </div>
            <h3 class="text-xl font-bold mb-4">{{ capability.title }}</h3>
            <p class="text-slate-500 text-sm leading-relaxed mb-6">{{ capability.description }}</p>
            <router-link :class="`text-${capability.color}-600 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all`" to="/solutions">了解更多 <iconify-icon icon="lucide:arrow-right"></iconify-icon></router-link>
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
            <iconify-icon class="text-3xl" icon="logos:pwa"></iconify-icon>
            <span class="text-2xl font-bold tracking-tight">智创未来<span class="text-blue-500">.</span></span>
          </div>
          <p class="text-sm leading-relaxed mb-8 max-w-xs">
            专注于企业级数字化转型解决方案，用科技的力量创造无限可能。成立于2011年，总部位于上海。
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
          <h5 class="text-white font-bold mb-6">核心业务</h5>
          <ul class="space-y-4 text-sm">
            <li><router-link class="hover:text-white transition-colors" to="/solutions">AI 视觉方案</router-link></li>
            <li><router-link class="hover:text-white transition-colors" to="/solutions">数字孪生平台</router-link></li>
            <li><router-link class="hover:text-white transition-colors" to="/solutions">云原生技术</router-link></li>
            <li><router-link class="hover:text-white transition-colors" to="/solutions">工业互联网</router-link></li>
          </ul>
        </div>
        <div>
          <h5 class="text-white font-bold mb-6">公司信息</h5>
          <ul class="space-y-4 text-sm">
            <li><router-link class="hover:text-white transition-colors" to="/about">关于我们</router-link></li>
            <li><router-link class="hover:text-white transition-colors" to="/projects">案例中心</router-link></li>
            <li><router-link class="hover:text-white transition-colors" to="/news">新闻动态</router-link></li>
            <li><router-link class="hover:text-white transition-colors" to="/contact">联系方式</router-link></li>
          </ul>
        </div>
        <div>
          <h5 class="text-white font-bold mb-6">联系我们</h5>
          <p class="text-sm leading-loose mb-4">
            上海市浦东新区张江高科技园区<br/>
            创新大厦 A座 2401室
          </p>
          <p class="text-sm">电话: 400-888-9999</p>
          <p class="text-sm">邮箱: info@zcwl.com</p>
        </div>
      </div>
      <div class="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-slate-800 text-xs flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© 2026 智创未来科技（上海）有限公司 版权所有 沪ICP备12345678号</p>
        <div class="flex gap-6">
          <a class="hover:text-white transition-colors" href="#">隐私政策</a>
          <a class="hover:text-white transition-colors" href="#">服务条款</a>
        </div>
      </div>
    </footer>
    <!-- 悬浮工具 -->
    <div class="fixed bottom-8 right-8 flex flex-col gap-3 z-50">
      <router-link class="w-12 h-12 bg-white shadow-xl rounded-full flex items-center justify-center text-slate-700 hover:bg-blue-600 hover:text-white transition-all group" to="/contact">
        <iconify-icon class="text-2xl" icon="ri:wechat-fill"></iconify-icon>
        <span class="absolute right-14 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">微信咨询</span>
      </router-link>
      <a class="w-12 h-12 bg-blue-600 shadow-xl rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-all group" href="tel:4008889999">
        <iconify-icon class="text-2xl" icon="ri:phone-fill"></iconify-icon>
        <span class="absolute right-14 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">电话联系</span>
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
          { value: '15+', label: '行业深耕年限' },
          { value: '500+', label: '成功交付项目' },
          { value: '120+', label: '核心软著专利' },
          { value: '30+', label: '覆盖全球城市' }
        ],
        capabilities: [
          {
            icon: 'hugeicons:ai-cloud',
            title: 'AI 视觉算法',
            description: '基于深度学习的高性能计算机视觉方案，支持实时目标检测、多目标跟踪及复杂场景识别。',
            color: 'blue'
          },
          {
            icon: 'hugeicons:cube-01',
            title: '数字孪生系统',
            description: '融合UE5渲染引擎与实时IoT数据，构建厘米级精度的数字化三维空间模型，实现可视化监控。',
            color: 'indigo'
          },
          {
            icon: 'hugeicons:cloud-server',
            title: '云原生架构',
            description: '采用微服务、容器化及DevOps流程，为企业应用提供高可用、弹性伸缩的底层技术支撑。',
            color: 'cyan'
          },
          {
            icon: 'hugeicons:factory',
            title: '工业互联网',
            description: '打通生产现场与管理端，通过数据分析优化生产流程，降低企业运营成本，提升效率。',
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