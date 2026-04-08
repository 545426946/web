<template>
  <div class="bg-slate-50 text-slate-900">
    <!-- 导航栏 -->
    <Navbar />
    <!-- Page Title -->
    <header class="pt-40 pb-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 class="text-4xl font-bold mb-4">Case Studies</h1>
            <p class="text-slate-500">Through real cases, understand how we help enterprises break through growth limits.</p>
          </div>
          <!-- Filter -->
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
                <span class="text-blue-600 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">View Details <iconify-icon icon="lucide:arrow-right"></iconify-icon></span>
              </div>
            </div>
          </router-link>
        </div>
        <!-- Load More -->
        <div class="mt-16 text-center">
          <button class="px-8 py-3 border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-100 transition-all font-semibold">Load More Cases</button>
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
  name: 'ProjectsView',
  components: {
    Navbar
  },
  data() {
    return {
      projects: [
        {
          id: 1,
          title: '"Smart Brain" Operation Command Center for a Super Large City',
          description: 'Based on digital twin technology, realizing concurrent management of 10,000-level real-time sensors in the city, helping to improve municipal management efficiency by 40%.',
          category: 'Smart City',
          date: 'March 2026',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/9a6c22c2d224494a81f0696eccdc987e.jpg'
        },
        {
          id: 2,
          title: 'AI Quality Inspection Production Line for a Joint Venture Automobile Brand',
          description: 'By deploying self-developed AI vision algorithms to replace manual weld inspection, the detection rate increased from 82% to 99.8%.',
          category: 'Industrial Manufacturing',
          date: 'January 2026',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/3ccf1c3283884369ba80a543bfc1b226.jpg'
        },
        {
          id: 3,
          title: 'Real-time Risk Control Decision-making Platform for State-owned Bank',
          description: 'Supporting real-time risk control anti-fraud system with millions of QPS, average decision delay less than 50ms.',
          category: 'Fintech',
          date: 'December 2025',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/f736676a69f54edcb3190f9f6a2d647c.jpg'
        },
        {
          id: 4,
          title: 'AGV Intelligent Scheduling System for Large Logistics Group',
          description: 'Cluster robot scheduling based on cloud-native architecture, solving 10x traffic impact during Double 11.',
          category: 'Retail Logistics',
          date: 'November 2025',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/940e3c85b4fa47338271676399d8d7bd.jpg'
        },
        {
          id: 5,
          title: 'Internet Hospital Imaging Cloud Platform for a Provincial Hospital',
          description: 'Connecting imaging data from 50 primary medical institutions across the province, AI-assisted diagnosis of lung nodules with 96% accuracy.',
          category: 'Healthcare',
          date: 'October 2025',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/076ba4eea7f64da2ade0ddb7ed4c496e.jpg'
        },
        {
          id: 6,
          title: 'Carbon Neutral Energy Management System for International Hub Airport',
          description: 'Real-time monitoring of carbon emissions in various airport areas, optimizing HVAC systems through AI scheduling, energy saving rate of 22%.',
          category: 'Smart City',
          date: 'September 2025',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/27f057819ace4f4aba855c84afafdb9f.jpg'
        }
      ],
      categories: ['All Projects', 'Smart City', 'Industrial Manufacturing', 'Fintech', 'Retail Logistics'],
      selectedCategory: 'All Projects',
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