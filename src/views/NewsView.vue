<template>
  <div class="bg-white text-slate-900">
    <!-- 导航栏 -->
    <Navbar />
    <!-- Header -->
    <header class="pt-40 pb-16 border-b border-slate-50">
      <div class="max-w-7xl mx-auto px-4">
        <h1 class="text-4xl font-bold mb-4">News & Industry Insights</h1>
        <p class="text-slate-500">Stay updated on the latest digital transformation trends, technology developments, and company milestones.</p>
      </div>
    </header>
    <!-- Blog Layout -->
    <section class="py-20 max-w-7xl mx-auto px-4">
      <div class="grid lg:grid-cols-3 gap-16">
        <!-- Main Content Area -->
        <div class="lg:col-span-2 space-y-12">
          <!-- Highlight Article -->
          <article v-for="item in news.filter(n => n.isFeatured)" :key="item.id" class="group">
            <div class="aspect-video rounded-3xl overflow-hidden mb-6">
              <img :alt="item.title" class="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" :src="item.image"/>
            </div>
            <div class="flex items-center gap-4 text-xs font-bold text-blue-600 mb-4 uppercase tracking-widest">
              <span>{{ item.category }}</span>
              <span class="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span class="text-slate-400">{{ item.date }}</span>
            </div>
            <h2 class="text-3xl font-bold mb-4 group-hover:text-blue-600 transition-colors">{{ item.title }}</h2>
            <p class="text-slate-500 leading-relaxed mb-6">{{ item.description }}</p>
            <a class="text-sm font-bold inline-flex items-center gap-1 group-hover:gap-2 transition-all" :href="`#`">阅读全文 <iconify-icon icon="lucide:arrow-right"></iconify-icon></a>
          </article>
          <!-- List Items -->
          <div v-for="item in news.filter(n => !n.isFeatured)" :key="item.id" class="flex flex-col md:flex-row gap-8 pt-12 border-t border-slate-100 group">
            <div class="w-full md:w-64 h-40 flex-shrink-0 rounded-2xl overflow-hidden">
              <img :alt="item.title" class="w-full h-full object-cover group-hover:scale-110 transition-all" :src="item.image"/>
            </div>
            <div class="flex-1">
              <div class="text-xs font-bold text-slate-400 mb-2">{{ item.category }} · {{ item.date }}</div>
              <h3 class="text-xl font-bold mb-3 group-hover:text-blue-600 transition-colors italic">{{ item.title }}</h3>
              <p class="text-slate-500 text-sm leading-relaxed line-clamp-2">{{ item.description }}</p>
            </div>
          </div>
          <!-- Pagination -->
          <div class="pt-12 flex justify-center gap-3">
            <button class="w-12 h-12 flex items-center justify-center rounded-full bg-blue-600 text-white font-semibold">1</button>
            <button class="w-12 h-12 flex items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all">2</button>
            <button class="w-12 h-12 flex items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all">3</button>
            <button class="w-12 h-12 flex items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all">
              <iconify-icon icon="lucide:chevron-right"></iconify-icon>
            </button>
          </div>
        </div>
        <!-- Sidebar -->
        <aside class="space-y-12">
          <!-- Search -->
          <div class="p-6 bg-slate-50 rounded-2xl">
            <h4 class="font-bold mb-4">Search Articles</h4>
            <div class="relative">
              <input class="w-full pl-4 pr-10 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="Enter keywords..." type="text"/>
              <iconify-icon class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" icon="lucide:search"></iconify-icon>
            </div>
          </div>
          <!-- Categories -->
          <div>
            <h4 class="font-bold mb-6 italic">Popular Categories</h4>
            <ul class="space-y-4">
              <li v-for="category in categories" :key="category.name" class="flex justify-between items-center group">
                <a class="text-slate-600 group-hover:text-blue-600 transition-colors" href="#">{{ category.name }}</a>
                <span class="text-xs bg-slate-100 px-2 py-0.5 rounded-full text-slate-400">{{ category.count.toString().padStart(2, '0') }}</span>
              </li>
            </ul>
          </div>
          <!-- Subscription Card -->
          <div class="p-8 bg-blue-600 rounded-3xl text-white">
            <iconify-icon class="text-4xl mb-4" icon="lucide:mail"></iconify-icon>
            <h4 class="text-xl font-bold mb-2">Get Weekly Report</h4>
            <p class="text-blue-100 text-sm mb-6 leading-relaxed">We deliver the latest industry news and 智创未来's cutting-edge technology updates to your inbox every week.</p>
            <input class="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/20 placeholder:text-blue-200 text-sm mb-4 focus:outline-none" placeholder="Your email address" type="email"/>
            <button class="w-full py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all shadow-lg">Subscribe Now</button>
          </div>
        </aside>
      </div>
    </section>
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
  name: 'NewsView',
  components: {
    Navbar
  },
  data() {
    return {
      news: [
        {
          id: 1,
          title: '石家庄佳诚网络技术有限公司 Ranked Among "Top 50 Digital Transformation Service Providers in China 2026"',
          description: 'At the recent China Digital Summit, 石家庄佳诚网络技术有限公司 once again won the industry\'s top honor for its outstanding innovation in AI vision and digital twin fields. This is the company\'s third consecutive year on this list...',
          category: 'Company News',
          date: 'April 7, 2026',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/51775e81e87a41d5b821358751172890.jpg',
          isFeatured: true
        },
        {
          id: 2,
          title: 'Post-Cloud Native Era: How Can Enterprises Build Efficient Edge Computing Architecture?',
          description: 'With the explosive growth of edge-side data processing demands, traditional central cloud architecture is facing severe challenges. This article will deeply analyze the integration path of edge computing and AI models...',
          category: 'Industry Insights',
          date: 'March 25, 2026',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/52de9594c38b4a3faab12589d3ad0c90.jpg'
        },
        {
          id: 3,
          title: '石家庄佳诚网络技术有限公司 Shanghai Second R&D Center Officially Operational',
          description: 'The 3,000-square-meter second R&D center is located in Lingang Free Trade Zone, focusing on technological breakthroughs in the industrial internet field and supporting overseas business...',
          category: 'Company Updates',
          date: 'March 10, 2026',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/ae2eb9b21cdf4df88535592b6b8071c3.jpg'
        },
        {
          id: 4,
          title: 'Decoding UE5 Nanite Technology in Ultra-Large City Twin Applications',
          description: 'In smart city projects, how to achieve real-time rendering of massive buildings without sacrificing precision? Our front-line architects bring you exclusive insights...',
          category: 'Technical Column',
          date: 'February 28, 2026',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/61bd84386b864ad688ceecb4f16342ef.jpg'
        }
      ],
      categories: [
        { name: 'Company News', count: 12 },
        { name: 'Industry Whitepapers', count: 5 },
        { name: 'Technical Breakthroughs', count: 28 },
        { name: 'Customer Interviews', count: 8 }
      ],
      loading: true,
      error: null
    }
  },
  mounted() {
    this.fetchNews();
  },
  methods: {
    async fetchNews() {
      try {
        this.loading = true;
        const data = await api.getNews();
        // 如果后端返回数据，则使用后端数据
        if (data) {
          this.news = data.news || this.news;
          this.categories = data.categories || this.categories;
        }
      } catch (err) {
        this.error = '获取数据失败，请稍后重试';
        console.error('Error fetching news:', err);
      } finally {
        this.loading = false;
      }
    }
  }
}
</script>