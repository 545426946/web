<template>
  <div class="bg-white text-slate-900">
    <!-- 导航栏 -->
    <Navbar />
    <!-- Header -->
    <header class="pt-40 pb-16 border-b border-slate-50">
      <div class="max-w-7xl mx-auto px-4">
        <h1 class="text-4xl font-bold mb-4">新闻与行业洞察</h1>
        <p class="text-slate-500">掌握数字化转型的最新动态、技术趋势与公司里程碑。</p>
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
          <div class="pt-12 flex justify-center gap-2">
            <button class="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-100 text-slate-400">1</button>
            <button class="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-all">2</button>
            <button class="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-all">3</button>
            <button class="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-100 transition-all">
              <iconify-icon icon="lucide:chevron-right"></iconify-icon>
            </button>
          </div>
        </div>
        <!-- Sidebar -->
        <aside class="space-y-12">
          <!-- Search -->
          <div class="p-6 bg-slate-50 rounded-2xl">
            <h4 class="font-bold mb-4">搜索文章</h4>
            <div class="relative">
              <input class="w-full pl-4 pr-10 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="输入关键词..." type="text"/>
              <iconify-icon class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" icon="lucide:search"></iconify-icon>
            </div>
          </div>
          <!-- Categories -->
          <div>
            <h4 class="font-bold mb-6 italic">热门分类</h4>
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
            <h4 class="text-xl font-bold mb-2">获取周报</h4>
            <p class="text-blue-100 text-sm mb-6 leading-relaxed">每周为您推送行业最前沿资讯与智创未来最新技术动态。</p>
            <input class="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/20 placeholder:text-blue-200 text-sm mb-4 focus:outline-none" placeholder="您的邮箱地址" type="email"/>
            <button class="w-full py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all shadow-lg">立即订阅</button>
          </div>
        </aside>
      </div>
    </section>
    <footer class="py-12 bg-slate-50 text-center text-slate-400 text-xs">
      © 2026 智创未来科技. 新闻资讯中心.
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
          title: '智创未来科技蝉联"2026年度中国数字化转型服务商50强"',
          description: '在近日举行的中国数字化峰会上，智创未来科技凭借在AI视觉与数字孪生领域的卓越创新，再次荣膺行业Top级殊荣。这也是公司连续第三年入选该榜单...',
          category: '公司新闻',
          date: '2026年04月07日',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/51775e81e87a41d5b821358751172890.jpg',
          isFeatured: true
        },
        {
          id: 2,
          title: '后云原生时代：企业如何构建高效的边缘算力架构？',
          description: '随着边缘侧数据处理需求的爆发式增长，传统的中心云架构正面临严峻挑战。本文将深度解析边缘计算与AI模型的融合路径...',
          category: '行业洞察',
          date: '2026-03-25',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/52de9594c38b4a3faab12589d3ad0c90.jpg'
        },
        {
          id: 3,
          title: '智创未来上海第二研发中心正式投入运营',
          description: '占地3000平米的第二研发中心落户临港自贸区，将专注深耕工业互联网领域的技术攻坚与出海业务支撑...',
          category: '公司动态',
          date: '2026-03-10',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/ae2eb9b21cdf4df88535592b6b8071c3.jpg'
        },
        {
          id: 4,
          title: '解密UE5 Nanite技术在超大规模城市孪生中的应用',
          description: '在智慧城市项目中，如何在不牺牲精度的前提下实现海量建筑的实时渲染？我们的一线架构师为您带来独家揭秘...',
          category: '技术专栏',
          date: '2026-02-28',
          image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/61bd84386b864ad688ceecb4f16342ef.jpg'
        }
      ],
      categories: [
        { name: '公司新闻', count: 12 },
        { name: '行业白皮书', count: 5 },
        { name: '技术攻坚', count: 28 },
        { name: '客户访谈', count: 8 }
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