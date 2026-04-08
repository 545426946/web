<template>
  <div class="bg-white text-slate-900">
    <!-- 导航栏 -->
    <Navbar />
    <!-- Page Header -->
    <header class="pt-40 pb-20 bg-slate-50 border-b border-slate-100">
      <div class="max-w-7xl mx-auto px-4">
        <h1 class="text-3xl sm:text-4xl font-bold mb-4">业务与技术详情</h1>
        <p class="text-slate-500 max-w-2xl text-base sm:text-lg">依托前沿技术架构与深厚的行业know-how，我们为各行业提供可落地的技术全景。</p>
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
    <!-- 技术架构展示 (ECharts) -->
    <section class="py-24 bg-slate-900 text-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold mb-4 transition-all duration-300 hover:text-blue-400">全栈技术架构图</h2>
          <p class="text-slate-400">从感知、传输、计算到展现，每一层都经过极致性能调优。</p>
        </div>
        <div class="w-full h-[500px] bg-slate-800 rounded-2xl p-8 border border-slate-700 transition-all duration-500 hover:shadow-2xl" id="chart-container"></div>
      </div>
    </section>
    <!-- 成功案例展示 -->
    <section class="py-24 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold mb-4 transition-all duration-300 hover:text-blue-600">成功案例展示</h2>
          <p class="text-slate-500 max-w-2xl mx-auto">我们为各行业客户提供了专业的技术解决方案，帮助他们实现数字化转型和业务增长。</p>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div v-for="caseItem in cases" :key="caseItem.id" class="bg-white rounded-2xl overflow-hidden shadow-md transition-all duration-500 hover:shadow-xl">
            <div class="h-48 bg-slate-200">
              <img :alt="caseItem.title" class="w-full h-full object-cover lazyload" loading="lazy" :src="caseItem.image"/>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold mb-3 transition-all duration-300 hover:text-blue-600">{{ caseItem.title }}</h3>
              <p class="text-slate-600 mb-4">{{ caseItem.description }}</p>
              <router-link class="text-blue-600 font-medium hover:underline transition-all duration-300" to="/projects">查看详情 →</router-link>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!-- 技术合作伙伴 -->
    <section class="py-24 border-t border-slate-100">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-2xl font-bold mb-4 transition-all duration-300 hover:text-blue-600">技术合作伙伴</h2>
          <p class="text-slate-500 max-w-2xl mx-auto">我们与行业领先的技术公司建立了长期稳定的合作关系，共同推动技术创新和行业发展。</p>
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
    <!-- 资质墙 Section -->
    <section class="py-24">
      <div class="max-w-7xl mx-auto px-4 text-center">
        <h2 class="text-2xl font-bold mb-12 transition-all duration-300 hover:text-blue-600">权威认证与资质荣誉</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          <div class="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2 text-center">
            <img alt="Award 1" class="h-16 mx-auto mb-4 transition-all duration-300 hover:scale-110 lazyload" loading="lazy" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/e43551045d8c406a8e513b5e2c0cd0b0.jpg"/>
            <div class="text-xs font-semibold text-slate-500 transition-all duration-300 hover:text-slate-900">国家高新技术企业</div>
          </div>
          <div class="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2 text-center">
            <img alt="Award 2" class="h-16 mx-auto mb-4 transition-all duration-300 hover:scale-110 lazyload" loading="lazy" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/303d7731adb04485aa350331ff58d679.jpg"/>
            <div class="text-xs font-semibold text-slate-500 transition-all duration-300 hover:text-slate-900">ISO9001认证</div>
          </div>
          <div class="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2 text-center">
            <img alt="Award 3" class="h-16 mx-auto mb-4 transition-all duration-300 hover:scale-110 lazyload" loading="lazy" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/bf2cd8b7fcbe49a0b3bf65c32bcb1bbd.jpg"/>
            <div class="text-xs font-semibold text-slate-500 transition-all duration-300 hover:text-slate-900">双软认证企业</div>
          </div>
          <div class="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2 text-center">
            <img alt="Award 4" class="h-16 mx-auto mb-4 transition-all duration-300 hover:scale-110 lazyload" loading="lazy" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/af64ec112e9149a883b41807db183225.jpg"/>
            <div class="text-xs font-semibold text-slate-500 transition-all duration-300 hover:text-slate-900">瞪羚企业认定</div>
          </div>
          <div class="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2 text-center">
            <img alt="Award 5" class="h-16 mx-auto mb-4 transition-all duration-300 hover:scale-110 lazyload" loading="lazy" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/c7847398c96248c9b172e837bc712d6c.jpg"/>
            <div class="text-xs font-semibold text-slate-500 transition-all duration-300 hover:text-slate-900">AI创新大奖</div>
          </div>
          <div class="p-6 border border-slate-100 rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-2 text-center">
            <img alt="Award 6" class="h-16 mx-auto mb-4 transition-all duration-300 hover:scale-110 lazyload" loading="lazy" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/1df51932b42c4f0286ba622b731728e2.jpg"/>
            <div class="text-xs font-semibold text-slate-500 transition-all duration-300 hover:text-slate-900">上海市专精特新</div>
          </div>
        </div>
      </div>
    </section>
    <!-- Footer -->
    <footer class="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div class="max-w-7xl mx-auto px-4 text-center">
        <p class="text-sm">© 2026 智创未来科技. All Rights Reserved.</p>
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
          title: 'AI 视觉感知算法',
          subtitle: '核心业务 01',
          color: 'blue',
          description: '我们自研的"泰坦感知"算法模型，在极低功耗下实现了毫秒级的高精度识别。支持在复杂的工业环境、弱光环境下进行精准的数据采集与分析。',
          features: [
            { label: '应用场景：', value: '智慧工厂质量质检、无人机避障感知、公共安全监控。' },
            { label: '技术亮点：', value: '轻量化Transformer架构，模型压缩率达85%，支持国产化芯片。' }
          ],
          image: '/img/豆包.png'
        },
        {
          id: 2,
          title: 'UE5+IoT 数字孪生平台',
          subtitle: '核心业务 02',
          color: 'indigo',
          description: '结合虚幻引擎5（UE5）的实时渲染能力与Nanite几何技术，我们能够构建支持海量并发连接、具备物理真实感的"数字城市"或"数字工厂"。',
          features: [
            { label: '应用场景：', value: '城市运行中心（IOC）、大型园区智慧运维、电力能源远程巡检。' },
            { label: '技术亮点：', value: '分布式实时渲染渲染，PB级IoT数据秒级下钻，多终端像素流推送。' }
          ],
          image: '/img/豆包 (1).png'
        },
        {
          id: 3,
          title: 'EdgeX 边缘计算平台',
          subtitle: '核心业务 03',
          color: 'green',
          description: '基于EdgeX Foundry开源框架，我们打造了高性能、低延迟的边缘计算平台，支持百万级设备接入和实时数据处理，为企业级应用提供强大的边缘智能能力。',
          features: [
            { label: '应用场景：', value: '智能工厂设备监控、智能交通信号控制、智能楼宇能源管理。' },
            { label: '技术亮点：', value: '容器化部署架构，支持Kubernetes编排，毫秒级数据处理能力。' }
          ],
          image: '/img/豆包 (2).png'
        }
      ],
      cases: [
        {
          id: 1,
          title: '某大型制造企业智能工厂改造',
          description: '通过AI视觉检测和边缘计算平台，实现了生产线上的实时质量检测和设备预测性维护，生产效率提升30%。',
          image: '/img/豆包 (3).png'
        },
        {
          id: 2,
          title: '智慧城市管理平台',
          description: '基于数字孪生技术，构建了城市运行管理平台，实现了交通、能源、环境等多领域的实时监控和智能调度。',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/case2.jpg'
        },
        {
          id: 3,
          title: '电力行业智能巡检系统',
          description: '利用AI视觉和无人机技术，实现了电力线路的自动巡检和故障检测，巡检效率提升80%，成本降低60%。',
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