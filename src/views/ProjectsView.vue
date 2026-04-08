<template>
  <div class="bg-slate-50 text-slate-900">
    <!-- 导航栏 -->
    <Navbar />
    <!-- 页面标题 -->
    <header class="pt-40 pb-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 class="text-4xl font-bold mb-4">案例中心</h1>
            <p class="text-slate-500">通过真实案例，了解我们如何助力企业突破增长极限。</p>
          </div>
          <!-- 筛选器 -->
          <div class="flex flex-wrap gap-2">
            <button v-for="category in categories" :key="category" @click="selectCategory(category)" :class="selectedCategory === category ? 'px-5 py-2 rounded-full bg-blue-600 text-white text-sm font-medium' : 'px-5 py-2 rounded-full bg-white border border-slate-200 text-slate-600 text-sm font-medium hover:border-blue-600 hover:text-blue-600 transition-all'">
              {{ category }}
            </button>
          </div>
        </div>
      </div>
    </header>
    <!-- 案例瀑布流列表 -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <router-link v-for="project in projects" :key="project.id" class="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all" :to="`/case-detail?id=${project.id}`">
            <div class="relative h-64 overflow-hidden">
              <img :alt="project.title" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" :src="project.image"/>
              <div class="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur rounded text-[10px] font-bold tracking-widest uppercase">{{ project.category }}</div>
            </div>
            <div class="p-6">
              <h3 class="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors">{{ project.title }}</h3>
              <p class="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-2">{{ project.description }}</p>
              <div class="flex items-center justify-between">
                <span class="text-slate-400 text-xs">{{ project.date }}</span>
                <span class="text-blue-600 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">查看详情 <iconify-icon icon="lucide:arrow-right"></iconify-icon></span>
              </div>
            </div>
          </router-link>
        </div>
        <!-- 加载更多 -->
        <div class="mt-16 text-center">
          <button class="px-8 py-3 border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-100 transition-all font-semibold">加载更多案例</button>
        </div>
      </div>
    </section>
    <!-- 页脚 -->
    <footer class="bg-white py-12 border-t border-slate-100">
      <div class="max-w-7xl mx-auto px-4 text-center">
        <p class="text-slate-400 text-sm font-medium">© 2026 智创未来科技. 每一个案例都是对未来的承诺.</p>
      </div>
    </footer>
  </div>
</template>

<script>
import Navbar from '../components/common/Navbar.vue';
import api from '../services/api';

export default {
  name: 'ProjectsView',
  components: {
    Navbar
  },
  data() {
    return {
      projects: [
        {
          id: 1,
          title: '某超大型城市"智慧大脑"运行指挥中心',
          description: '基于数字孪生技术，实现城市万级实时传感器并发管理，助力市政管理效率提升40%。',
          category: '智慧城市',
          date: '2026年03月',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/9a6c22c2d224494a81f0696eccdc987e.jpg'
        },
        {
          id: 2,
          title: '某合资汽车品牌AI质量检测生产线',
          description: '通过部署自研AI视觉算法，代替人工进行焊缝质检，检出率从82%提升至99.8%。',
          category: '工业制造',
          date: '2026年01月',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/3ccf1c3283884369ba80a543bfc1b226.jpg'
        },
        {
          id: 3,
          title: '国有大行实时风控决策中台建设',
          description: '支撑千万级QPS的实时风控反欺诈系统，平均决策延迟小于50ms。',
          category: '金融科技',
          date: '2025年12月',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/f736676a69f54edcb3190f9f6a2d647c.jpg'
        },
        {
          id: 4,
          title: '大型物流集团AGV智能调度系统',
          description: '基于云原生架构实现的集群机器人调度，解决双11期间10倍流量冲击。',
          category: '零售物流',
          date: '2025年11月',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/940e3c85b4fa47338271676399d8d7bd.jpg'
        },
        {
          id: 5,
          title: '某省立医院互联网医院影像云平台',
          description: '打通全省50家基层医疗机构影像数据，AI辅助诊断肺部小结节准确率达96%。',
          category: '医疗健康',
          date: '2025年10月',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/076ba4eea7f64da2ade0ddb7ed4c496e.jpg'
        },
        {
          id: 6,
          title: '国际枢纽机场碳中和能源管控系统',
          description: '实时监测机场各区域碳排放，通过AI调度优化暖通系统，节能率达22%。',
          category: '智慧城市',
          date: '2025年09月',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/27f057819ace4f4aba855c84afafdb9f.jpg'
        }
      ],
      categories: ['全部项目', '智慧城市', '工业制造', '金融科技', '零售物流'],
      selectedCategory: '全部项目',
      loading: true,
      error: null
    }
  },
  mounted() {
    this.fetchProjects();
  },
  methods: {
    async fetchProjects() {
      try {
        this.loading = true;
        const data = await api.getProjects();
        // 如果后端返回数据，则使用后端数据
        if (data) {
          this.projects = data.projects || this.projects;
          this.categories = data.categories || this.categories;
        }
      } catch (err) {
        this.error = '获取数据失败，请稍后重试';
        console.error('Error fetching projects:', err);
      } finally {
        this.loading = false;
      }
    },
    selectCategory(category) {
      this.selectedCategory = category;
      // 这里可以添加筛选逻辑
    }
  }
}
</script>