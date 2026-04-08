<template>
  <div class="bg-white text-slate-900">
    <!-- 导航栏 -->
    <Navbar />
    <!-- Hero Section -->
    <section class="pt-40 pb-20 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4">
        <h1 class="text-5xl font-bold mb-6 text-center">联系我们</h1>
        <p class="text-xl text-slate-500 max-w-2xl mx-auto text-center">
          无论您是寻求技术合作、商务咨询还是加入我们的团队，我们都期待与您深入交流。
        </p>
      </div>
    </section>
    <!-- Contact Form & Info -->
    <section class="py-20 max-w-7xl mx-auto px-4">
      <div class="grid md:grid-cols-2 gap-16">
        <!-- Contact Form -->
        <div class="space-y-6">
          <h2 class="text-3xl font-bold">发送消息</h2>
          <p class="text-slate-500 leading-relaxed">
            请详细描述您的需求，我们将在24小时内回复您。</p>
          <form @submit.prevent="submitForm" class="space-y-4 pt-6">
            <div class="grid md:grid-cols-2 gap-4">
              <input v-model="formData.name" class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="姓名" type="text" required/>
              <input v-model="formData.company" class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="公司" type="text"/>
            </div>
            <div class="grid md:grid-cols-2 gap-4">
              <input v-model="formData.email" class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="邮箱" type="email" required/>
              <input v-model="formData.phone" class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="电话" type="tel"/>
            </div>
            <select v-model="formData.type" class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white">
              <option value="">请选择咨询类型</option>
              <option value="技术合作">技术合作</option>
              <option value="商务合作">商务合作</option>
              <option value="人才招聘">人才招聘</option>
              <option value="其他">其他</option>
            </select>
            <textarea v-model="formData.message" class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 min-h-[120px]" placeholder="请详细描述您的需求..." required></textarea>
            <div v-if="error" class="text-red-500 text-sm mb-4">
              {{ error }}
            </div>
            <div v-if="success" class="text-green-500 text-sm mb-4">
              提交成功！我们将尽快与您联系。
            </div>
            <button :disabled="loading" class="w-full py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all shadow-lg disabled:opacity-70">
              {{ loading ? '提交中...' : '提交信息' }}
            </button>
          </form>
        </div>
        <!-- Contact Info -->
        <div class="space-y-12">
          <div>
            <h2 class="text-3xl font-bold mb-6">联系方式</h2>
            <ul class="space-y-6">
              <li class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <iconify-icon icon="lucide:map-pin"></iconify-icon>
                </div>
                <div>
                  <h4 class="font-bold mb-1">总部地址</h4>
                  <p class="text-slate-500 text-sm">上海市浦东新区张江高科技园区博云路2号</p>
                </div>
              </li>
              <li class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <iconify-icon icon="lucide:phone"></iconify-icon>
                </div>
                <div>
                  <h4 class="font-bold mb-1">联系电话</h4>
                  <p class="text-slate-500 text-sm">400-888-8888</p>
                </div>
              </li>
              <li class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <iconify-icon icon="lucide:mail"></iconify-icon>
                </div>
                <div>
                  <h4 class="font-bold mb-1">电子邮箱</h4>
                  <p class="text-slate-500 text-sm">contact@zhichuang.com</p>
                </div>
              </li>
              <li class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <iconify-icon icon="lucide:clock"></iconify-icon>
                </div>
                <div>
                  <h4 class="font-bold mb-1">工作时间</h4>
                  <p class="text-slate-500 text-sm">周一至周五 9:00-18:00</p>
                </div>
              </li>
            </ul>
          </div>
          <!-- Social Links -->
          <div>
            <h3 class="font-bold mb-4">关注我们</h3>
            <div class="flex gap-4">
              <a class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all" href="#">
                <iconify-icon icon="lucide:linkedin"></iconify-icon>
              </a>
              <a class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all" href="#">
                <iconify-icon icon="lucide:twitter"></iconify-icon>
              </a>
              <a class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all" href="#">
                <iconify-icon icon="lucide:github"></iconify-icon>
              </a>
              <a class="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white transition-all" href="#">
                <iconify-icon icon="lucide:wechat"></iconify-icon>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!-- Map Section -->
    <section class="py-20 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4">
        <div class="rounded-3xl overflow-hidden h-[500px] border border-slate-200">
          <!-- 地图占位 -->
          <div class="w-full h-full bg-slate-200 flex items-center justify-center">
            <p class="text-slate-500">地图加载中...</p>
          </div>
        </div>
      </div>
    </section>
    <!-- Footer -->
    <footer class="bg-slate-900 text-white py-16">
      <div class="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
        <div>
          <h3 class="text-xl font-bold mb-4">智创未来科技</h3>
          <p class="text-slate-400 text-sm leading-relaxed">
            专注于AI、云计算与数字孪生技术的研发与应用，为企业提供全方位的数字化转型解决方案。
          </p>
        </div>
        <div>
          <h4 class="font-bold mb-4">快速链接</h4>
          <ul class="space-y-2 text-slate-400 text-sm">
            <li><a class="hover:text-white transition-colors" href="#">首页</a></li>
            <li><a class="hover:text-white transition-colors" href="#">解决方案</a></li>
            <li><a class="hover:text-white transition-colors" href="#">案例中心</a></li>
            <li><a class="hover:text-white transition-colors" href="#">关于我们</a></li>
            <li><a class="hover:text-white transition-colors" href="#">联系我们</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-bold mb-4">服务领域</h4>
          <ul class="space-y-2 text-slate-400 text-sm">
            <li><a class="hover:text-white transition-colors" href="#">AI视觉感知</a></li>
            <li><a class="hover:text-white transition-colors" href="#">数字孪生</a></li>
            <li><a class="hover:text-white transition-colors" href="#">边缘计算</a></li>
            <li><a class="hover:text-white transition-colors" href="#">云原生架构</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-bold mb-4">联系方式</h4>
          <ul class="space-y-2 text-slate-400 text-sm">
            <li class="flex items-center gap-2">
              <iconify-icon icon="lucide:map-pin"></iconify-icon>
              <span>上海市浦东新区张江高科技园区</span>
            </li>
            <li class="flex items-center gap-2">
              <iconify-icon icon="lucide:phone"></iconify-icon>
              <span>400-888-8888</span>
            </li>
            <li class="flex items-center gap-2">
              <iconify-icon icon="lucide:mail"></iconify-icon>
              <span>contact@zhichuang.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div class="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        © 2026 智创未来科技. 保留所有权利.
      </div>
    </footer>
  </div>
</template>

<script>
import Navbar from '../components/common/Navbar.vue';
import api from '../services/api';

export default {
  name: 'ContactView',
  components: {
    Navbar
  },
  data() {
    return {
      formData: {
        name: '',
        company: '',
        email: '',
        phone: '',
        type: '',
        message: ''
      },
      loading: false,
      success: false,
      error: null
    }
  },
  methods: {
    async submitForm() {
      try {
        this.loading = true;
        this.error = null;
        
        // 表单验证
        if (!this.formData.name || !this.formData.email || !this.formData.message) {
          this.error = '请填写必填字段';
          return;
        }
        
        await api.contact(this.formData);
        this.success = true;
        // 重置表单
        this.formData = {
          name: '',
          company: '',
          email: '',
          phone: '',
          type: '',
          message: ''
        };
        // 3秒后重置成功状态
        setTimeout(() => {
          this.success = false;
        }, 3000);
      } catch (err) {
        this.error = '提交失败，请稍后重试';
        console.error('Error submitting contact form:', err);
      } finally {
        this.loading = false;
      }
    }
  }
}
</script>