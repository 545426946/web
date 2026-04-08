<template>
  <div class="bg-white text-slate-900">
    <!-- 导航栏 -->
    <Navbar />
    <!-- Page Header -->
    <header class="pt-40 pb-20 bg-slate-50 border-b border-slate-100">
      <div class="max-w-7xl mx-auto px-4">
        <h1 class="text-3xl sm:text-4xl font-bold mb-4">Services & Technology Details</h1>
        <p class="text-slate-500 max-w-2xl text-base sm:text-lg">Leveraging cutting-edge technology architecture and deep industry know-how, we provide implementable technology solutions for various industries.</p>
      </div>
    </header>
    <!-- 服务详情 Section -->
    <section class="py-24 space-y-32">
      <div v-for="(solution, index) in solutions" :key="solution.id" class="max-w-7xl mx-auto px-4" :class="`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-16 transition-all duration-700 ease-in-out hover:opacity-95`">
        <div class="flex-1">
          <div :class="`inline-block px-3 py-1 bg-${solution.color}-50 text-${solution.color}-600 text-xs font-bold rounded mb-4 transition-all duration-300 hover:bg-${solution.color}-100`">{{ solution.subtitle }}</div>
          <h2 :class="`text-3xl font-bold mb-6 italic transition-all duration-300 hover:text-${solution.color}-700`">{{ solution.title }}</h2>
          <p class="text-slate-600 leading-relaxed mb-6">
            {{ solution.description }}
          </p>
          <ul class="space-y-4">
            <li v-for="(feature, fIndex) in solution.features" :key="fIndex" class="flex items-start gap-3 transition-all duration-300 hover:translate-x-2">
              <iconify-icon :class="`text-${solution.color}-600 mt-1 transition-all duration-300 hover:scale-110`" icon="lucide:check-circle"></iconify-icon>
              <div><strong class="text-slate-900">{{ feature.label }}</strong>{{ feature.value }}</div>
            </li>
          </ul>
        </div>
        <div class="flex-1 bg-slate-100 rounded-3xl overflow-hidden aspect-video transition-all duration-500 hover:shadow-xl">
          <img :alt="solution.title" class="w-full h-full object-cover transition-all duration-700 hover:scale-105 lazyload" loading="lazy" :src="solution.image"/>
        </div>
      </div>
    </section>
    <!-- Technology Architecture Display (ECharts) -->
    <section class="py-24 bg-slate-900 text-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold mb-4 transition-all duration-300 hover:text-blue-400">Full-Stack Technology Architecture</h2>
          <p class="text-slate-400">From perception, transmission, computing to presentation, every layer has undergone extreme performance optimization.</p>
        </div>
        <div class="w-full h-[500px] bg-slate-800 rounded-2xl p-8 border border-slate-700 transition-all duration-500 hover:shadow-2xl" id="chart-container"></div>
      </div>
    </section>
    <!-- Success Case Showcase -->
    <section class="py-24 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold mb-4 transition-all duration-300 hover:text-blue-600">Success Case Showcase</h2>
          <p class="text-slate-500 max-w-2xl mx-auto">We have provided professional technical solutions for customers in various industries, helping them achieve digital transformation and business growth.</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="caseItem in cases" :key="caseItem.id" class="bg-white rounded-2xl overflow-hidden shadow-md transition-all duration-500 hover:shadow-xl">
            <div class="h-48 bg-slate-200">
              <img :alt="caseItem.title" class="w-full h-full object-cover lazyload" loading="lazy" :src="caseItem.image"/>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold mb-3 transition-all duration-300 hover:text-blue-600">{{ caseItem.title }}</h3>
              <p class="text-slate-600 mb-4">{{ caseItem.description }}</p>
              <router-link class="text-blue-600 font-medium hover:underline transition-all duration-300" to="/projects">View Details →</router-link>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!-- Technology Partners -->
    <section class="py-24 border-t border-slate-100">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-2xl font-bold mb-4 transition-all duration-300 hover:text-blue-600">Technology Partners</h2>
          <p class="text-slate-500 max-w-2xl mx-auto">We have established long-term and stable cooperative relationships with industry-leading technology companies to jointly promote technological innovation and industry development.</p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          <div class="flex items-center justify-center p-6 border border-slate-100 rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <img alt="Partner 1" class="h-12 object-contain" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/partner1.png"/>
          </div>
          <div class="flex items-center justify-center p-6 border border-slate-100 rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <img alt="Partner 2" class="h-12 object-contain" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/partner2.png"/>
          </div>
          <div class="flex items-center justify-center p-6 border border-slate-100 rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <img alt="Partner 3" class="h-12 object-contain" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/partner3.png"/>
          </div>
          <div class="flex items-center justify-center p-6 border border-slate-100 rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <img alt="Partner 4" class="h-12 object-contain" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/partner4.png"/>
          </div>
          <div class="flex items-center justify-center p-6 border border-slate-100 rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <img alt="Partner 5" class="h-12 object-contain" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/partner5.png"/>
          </div>
          <div class="flex items-center justify-center p-6 border border-slate-100 rounded-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <img alt="Partner 6" class="h-12 object-contain" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/partner6.png"/>
          </div>
        </div>
      </div>
    </section>
    <!-- Certification Wall Section -->
    <section class="py-24">
      <div class="max-w-7xl mx-auto px-4 text-center">
        <h2 class="text-2xl font-bold mb-12 transition-all duration-300 hover:text-blue-600">Authoritative Certifications & Honors</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          <div class="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2 text-center">
            <img alt="Award 1" class="h-16 mx-auto mb-4 transition-all duration-300 hover:scale-110 lazyload" loading="lazy" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/e43551045d8c406a8e513b5e2c0cd0b0.jpg"/>
            <div class="text-xs font-semibold text-slate-500 transition-all duration-300 hover:text-slate-900">National High-Tech Enterprise</div>
          </div>
          <div class="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2 text-center">
            <img alt="Award 2" class="h-16 mx-auto mb-4 transition-all duration-300 hover:scale-110 lazyload" loading="lazy" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/303d7731adb04485aa350331ff58d679.jpg"/>
            <div class="text-xs font-semibold text-slate-500 transition-all duration-300 hover:text-slate-900">ISO9001 Certification</div>
          </div>
          <div class="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2 text-center">
            <img alt="Award 3" class="h-16 mx-auto mb-4 transition-all duration-300 hover:scale-110 lazyload" loading="lazy" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/bf2cd8b7fcbe49a0b3bf65c32bcb1bbd.jpg"/>
            <div class="text-xs font-semibold text-slate-500 transition-all duration-300 hover:text-slate-900">Double Software Certification</div>
          </div>
          <div class="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2 text-center">
            <img alt="Award 4" class="h-16 mx-auto mb-4 transition-all duration-300 hover:scale-110 lazyload" loading="lazy" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/af64ec112e9149a883b41807db183225.jpg"/>
            <div class="text-xs font-semibold text-slate-500 transition-all duration-300 hover:text-slate-900">Gazelle Enterprise Certification</div>
          </div>
          <div class="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2 text-center">
            <img alt="Award 5" class="h-16 mx-auto mb-4 transition-all duration-300 hover:scale-110 lazyload" loading="lazy" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/c7847398c96248c9b172e837bc712d6c.jpg"/>
            <div class="text-xs font-semibold text-slate-500 transition-all duration-300 hover:text-slate-900">AI Innovation Award</div>
          </div>
          <div class="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2 text-center">
            <img alt="Award 6" class="h-16 mx-auto mb-4 transition-all duration-300 hover:scale-110 lazyload" loading="lazy" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/1df51932b42c4f0286ba622b731728e2.jpg"/>
            <div class="text-xs font-semibold text-slate-500 transition-all duration-300 hover:text-slate-900">Shanghai Specialized, Refined, Distinctive & Novel Enterprise</div>
          </div>
        </div>
      </div>
    </section>
    <!-- Footer -->
    <footer class="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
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
          <p class="text-sm">© 2026 石家庄佳诚网络技术有限公司. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
import Navbar from '../components/common/Navbar.vue';
import api from '../services/api';

export default {
  name: 'SolutionsView',
  components: {
    Navbar
  },
  data() {
    return {
      chart: null,
      solutions: [
        {
          id: 1,
          title: 'AI Vision Perception Algorithm',
          subtitle: 'Core Business 01',
          color: 'blue',
          description: 'Our self-developed "Titan Perception" algorithm model achieves millisecond-level high-precision recognition with extremely low power consumption. It supports precise data collection and analysis in complex industrial environments and low-light conditions.',
          features: [
            { label: 'Application Scenarios: ', value: 'Smart factory quality inspection, drone obstacle avoidance perception, public security monitoring.' },
            { label: 'Technical Highlights: ', value: 'Lightweight Transformer architecture, 85% model compression rate, support for domestic chips.' }
          ],
          image: '/img/豆包.png'
        },
        {
          id: 2,
          title: 'UE5+IoT Digital Twin Platform',
          subtitle: 'Core Business 02',
          color: 'indigo',
          description: 'Combining Unreal Engine 5 (UE5) real-time rendering capabilities with Nanite geometry technology, we can build "digital cities" or "digital factories" that support massive concurrent connections and have physical realism.',
          features: [
            { label: 'Application Scenarios: ', value: 'City Operations Center (IOC), large-scale park intelligent operation and maintenance, power energy remote inspection.' },
            { label: 'Technical Highlights: ', value: 'Distributed real-time rendering, PB-level IoT data second-level drill-down, multi-terminal pixel streaming.' }
          ],
          image: '/img/豆包 (1).png'
        },
        {
          id: 3,
          title: 'EdgeX Edge Computing Platform',
          subtitle: 'Core Business 03',
          color: 'green',
          description: 'Based on the EdgeX Foundry open-source framework, we have built a high-performance, low-latency edge computing platform that supports millions of device connections and real-time data processing, providing powerful edge intelligence capabilities for enterprise-level applications.',
          features: [
            { label: 'Application Scenarios: ', value: 'Smart factory equipment monitoring, intelligent traffic signal control, smart building energy management.' },
            { label: 'Technical Highlights: ', value: 'Containerized deployment architecture, support for Kubernetes orchestration, millisecond-level data processing capability.' }
          ],
          image: '/img/豆包 (2).png'
        }
      ],
      cases: [
        {
          id: 1,
          title: 'Intelligent Factory Transformation for a Large Manufacturing Enterprise',
          description: 'Through AI visual inspection and edge computing platform, real-time quality inspection and predictive maintenance of equipment on the production line were realized, increasing production efficiency by 30%.',
          image: '/img/豆包 (3).png'
        },
        {
          id: 2,
          title: 'Smart City Management Platform',
          description: 'Based on digital twin technology, a city operation management platform was built, realizing real-time monitoring and intelligent scheduling in multiple fields such as transportation, energy, and environment.',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/case2.jpg'
        },
        {
          id: 3,
          title: 'Intelligent Inspection System for Power Industry',
          description: 'Using AI vision and drone technology, automatic inspection and fault detection of power lines were realized, increasing inspection efficiency by 80% and reducing costs by 60%.',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/case3.jpg'
        }
      ],
      loading: true,
      error: null
    }
  },
  mounted() {
    this.fetchSolutions();
    this.initChart();
  },
  methods: {
    async fetchSolutions() {
      try {
        this.loading = true;
        const data = await api.getSolutions();
        // 如果后端返回数据，则使用后端数据
        if (data) {
          this.solutions = data.solutions || this.solutions;
          this.cases = data.cases || this.cases;
        }
      } catch (err) {
        this.error = '获取数据失败，请稍后重试';
        console.error('Error fetching solutions:', err);
      } finally {
        this.loading = false;
      }
    },
    initChart() {
      // 初始化 ECharts
      if (typeof echarts !== 'undefined') {
        const chartContainer = document.getElementById('chart-container');
        if (chartContainer) {
          this.chart = echarts.init(chartContainer);
          const option = {
            tooltip: {
              trigger: 'item'
            },
            legend: {
              top: '5%',
              left: 'center'
            },
            series: [
              {
                name: '技术架构',
                type: 'sankey',
                left: 50,
                top: 20,
                right: 50,
                bottom: 20,
                data: [
                  { name: '感知层' },
                  { name: '传输层' },
                  { name: '边缘计算' },
                  { name: '云平台' },
                  { name: '应用层' },
                  { name: 'AI 算法' },
                  { name: '数字孪生' }
                ],
                links: [
                  { source: '感知层', target: '传输层', value: 5 },
                  { source: '传输层', target: '边缘计算', value: 3 },
                  { source: '传输层', target: '云平台', value: 2 },
                  { source: '边缘计算', target: '应用层', value: 2 },
                  { source: '云平台', target: 'AI 算法', value: 1 },
                  { source: 'AI 算法', target: '应用层', value: 1 },
                  { source: '云平台', target: '数字孪生', value: 1 },
                  { source: '数字孪生', target: '应用层', value: 1 }
                ],
                lineStyle: {
                  color: 'gradient',
                  curveness: 0.5
                },
                itemStyle: {
                  color: function(params) {
                    const colors = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#6366f1', '#14b8a6'];
                    return colors[params.dataIndex % colors.length];
                  },
                  borderColor: '#fff'
                },
                label: {
                  color: '#fff'
                }
              }
            ]
          };
          this.chart.setOption(option);
          
          // 响应式调整
          this.resizeHandler = () => {
            this.chart.resize();
          };
          window.addEventListener('resize', this.resizeHandler);
        }
      }
    }
  },
  beforeUnmount() {
    // 清理
    if (this.chart) {
      this.chart.dispose();
    }
    if (this.resizeHandler) {
      window.removeEventListener('resize', this.resizeHandler);
    }
  }
}
</script>