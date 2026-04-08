<template>
  <div class="bg-white text-slate-900">
    <!-- 导航栏 -->
    <Navbar />
    <!-- Hero Section -->
    <section class="pt-40 pb-20 bg-slate-50">
      <div class="max-w-7xl mx-auto px-4">
        <h1 class="text-5xl font-bold mb-6 text-center">Contact Us</h1>
        <p class="text-xl text-slate-500 max-w-2xl mx-auto text-center">
          Whether you are seeking technical cooperation, business consultation, or joining our team, we look forward to having in-depth communication with you.
        </p>
      </div>
    </section>
    <!-- Contact Form & Info -->
    <section class="py-20 max-w-7xl mx-auto px-4">
      <div class="grid md:grid-cols-2 gap-16">
        <!-- Contact Form -->
        <div class="space-y-6">
          <h2 class="text-3xl font-bold">Send Message</h2>
          <p class="text-slate-500 leading-relaxed">
            Please describe your needs in detail, and we will reply to you within 24 hours.</p>
          <form @submit.prevent="submitForm" class="space-y-4 pt-6">
            <div class="grid md:grid-cols-2 gap-4">
              <input v-model="formData.name" class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="Name" type="text" required/>
              <input v-model="formData.company" class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="Company" type="text"/>
            </div>
            <div class="grid md:grid-cols-2 gap-4">
              <input v-model="formData.email" class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="Email" type="email" required/>
              <input v-model="formData.phone" class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600" placeholder="Phone" type="tel"/>
            </div>
            <select v-model="formData.type" class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white">
              <option value="">Please select consultation type</option>
              <option value="技术合作">Technical Cooperation</option>
              <option value="商务合作">Business Cooperation</option>
              <option value="人才招聘">Talent Recruitment</option>
              <option value="其他">Other</option>
            </select>
            <textarea v-model="formData.message" class="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 min-h-[120px]" placeholder="Please describe your needs in detail..." required></textarea>
            <div v-if="error" class="text-red-500 text-sm mb-4">
              {{ error }}
            </div>
            <div v-if="success" class="text-green-500 text-sm mb-4">
              Submission successful! We will contact you as soon as possible.
            </div>
            <button :disabled="loading" class="w-full py-4 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all shadow-lg disabled:opacity-70">
              {{ loading ? 'Submitting...' : 'Submit Information' }}
            </button>
          </form>
        </div>
        <!-- Contact Info -->
        <div class="space-y-12">
          <div>
            <h2 class="text-3xl font-bold mb-6">Contact Information</h2>
            <ul class="space-y-6">
              <li class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <iconify-icon icon="lucide:map-pin"></iconify-icon>
                </div>
                <div>
                  <h4 class="font-bold mb-1">Headquarters Address</h4>
                  <p class="text-slate-500 text-sm">No. 2 Boyun Road, Zhangjiang Hi-Tech Park, Pudong New District, Shanghai</p>
                </div>
              </li>
              <li class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <iconify-icon icon="lucide:phone"></iconify-icon>
                </div>
                <div>
                  <h4 class="font-bold mb-1">Contact Phone</h4>
                  <p class="text-slate-500 text-sm">400-888-8888</p>
                </div>
              </li>
              <li class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <iconify-icon icon="lucide:mail"></iconify-icon>
                </div>
                <div>
                  <h4 class="font-bold mb-1">Email</h4>
                  <p class="text-slate-500 text-sm">contact@zhichuang.com</p>
                </div>
              </li>
              <li class="flex items-start gap-4">
                <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <iconify-icon icon="lucide:clock"></iconify-icon>
                </div>
                <div>
                  <h4 class="font-bold mb-1">Working Hours</h4>
                  <p class="text-slate-500 text-sm">Monday to Friday 9:00-18:00</p>
                </div>
              </li>
            </ul>
          </div>
          <!-- Social Links -->
          <div>
            <h3 class="font-bold mb-4">Follow Us</h3>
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
          <!-- Map Placeholder -->
          <div class="w-full h-full bg-slate-200 flex items-center justify-center">
            <p class="text-slate-500">Map loading...</p>
          </div>
        </div>
      </div>
    </section>
    <!-- Footer -->
    <footer class="bg-slate-900 text-white py-16">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex flex-col items-center mb-12">
          <div class="flex items-center gap-2 mb-4">
            <img class="h-10 w-auto" src="/img/a125a093322e4bbca4216e25485b7d39.png" alt="石家庄佳诚网络技术有限公司">
            <span class="text-2xl font-bold tracking-tight text-white">石家庄佳诚网络技术有限公司<span class="text-blue-600">.</span></span>
          </div>
          <p class="text-sm text-slate-400 text-center max-w-2xl">
            Focused on enterprise-level digital transformation solutions, creating infinite possibilities through technology.
          </p>
        </div>
        <div class="grid md:grid-cols-4 gap-8">
          <div>
            <h3 class="text-xl font-bold mb-4">石家庄佳诚网络技术有限公司</h3>
            <p class="text-slate-400 text-sm leading-relaxed">
              Focused on the research and application of AI, cloud computing, and digital twin technologies, providing comprehensive digital transformation solutions for enterprises.
            </p>
          </div>
          <div>
            <h4 class="font-bold mb-4">Quick Links</h4>
            <ul class="space-y-2 text-slate-400 text-sm">
              <li><a class="hover:text-white transition-colors" href="#">Home</a></li>
              <li><a class="hover:text-white transition-colors" href="#">Solutions</a></li>
              <li><a class="hover:text-white transition-colors" href="#">Case Studies</a></li>
              <li><a class="hover:text-white transition-colors" href="#">About Us</a></li>
              <li><a class="hover:text-white transition-colors" href="#">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-bold mb-4">Service Areas</h4>
            <ul class="space-y-2 text-slate-400 text-sm">
              <li><a class="hover:text-white transition-colors" href="#">AI Vision Perception</a></li>
              <li><a class="hover:text-white transition-colors" href="#">Digital Twin</a></li>
              <li><a class="hover:text-white transition-colors" href="#">Edge Computing</a></li>
              <li><a class="hover:text-white transition-colors" href="#">Cloud-Native Architecture</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-bold mb-4">Contact</h4>
            <ul class="space-y-2 text-slate-400 text-sm">
              <li class="flex items-center gap-2">
                <iconify-icon icon="lucide:map-pin"></iconify-icon>
                <span>Zhangjiang Hi-Tech Park, Pudong New District, Shanghai</span>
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
          © 2026 石家庄佳诚网络技术有限公司. All Rights Reserved.
        </div>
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