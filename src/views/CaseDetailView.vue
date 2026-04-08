<template>
  <div class="bg-white text-slate-900">
    <!-- 导航栏 -->
    <nav class="h-20 border-b border-slate-100 px-4 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-md z-50">
      <div class="flex items-center gap-4">
        <router-link class="w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-50 border border-slate-100 transition-all" to="/projects">
          <iconify-icon icon="lucide:arrow-left"></iconify-icon>
        </router-link>
        <span class="text-sm font-bold text-slate-400">案例中心 / <span class="text-slate-900">详情</span></span>
      </div>
      <div class="flex items-center gap-2">
        <iconify-icon class="text-2xl" icon="logos:pwa"></iconify-icon>
        <span class="font-bold tracking-tight">智创未来</span>
      </div>
    </nav>
    <!-- Project Hero -->
    <section class="py-20 bg-slate-50">
      <div class="max-w-5xl mx-auto px-4">
        <div class="mb-12">
          <div class="flex flex-wrap gap-2 mb-6">
            <span class="px-3 py-1 bg-blue-100 text-blue-600 text-[10px] font-bold rounded uppercase">智慧城市</span>
            <span class="px-3 py-1 bg-emerald-100 text-emerald-600 text-[10px] font-bold rounded uppercase">数字孪生</span>
            <span class="px-3 py-1 bg-slate-200 text-slate-600 text-[10px] font-bold rounded uppercase">UE5 渲染</span>
          </div>
          <h1 class="text-4xl md:text-5xl font-bold mb-8 leading-tight">某超大型城市“智慧大脑”<br/>运行指挥中心系统建设</h1>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-slate-200">
            <div>
              <div class="text-xs text-slate-400 mb-1">客户名称</div>
              <div class="font-bold">某直辖市市政管理局</div>
            </div>
            <div>
              <div class="text-xs text-slate-400 mb-1">实施周期</div>
              <div class="font-bold">14 个月</div>
            </div>
            <div>
              <div class="text-xs text-slate-400 mb-1">交付时间</div>
              <div class="font-bold">2026年03月</div>
            </div>
            <div>
              <div class="text-xs text-slate-400 mb-1">交付成果</div>
              <div class="font-bold text-blue-600 underline">查看验收报告</div>
            </div>
          </div>
        </div>
        <img alt="Case Main Visual" class="w-full rounded-2xl shadow-2xl" src="https://modao.cc/agent-py/media/generated_images/2026-04-07/d0198b18056e462ba30daf35f1560ac0.jpg"/>
      </div>
    </section>
    <!-- Content Section -->
    <section class="py-24 max-w-4xl mx-auto px-4">
      <div class="mb-20">
        <h2 class="text-2xl font-bold mb-6 flex items-center gap-3">
          <span class="w-1 h-6 bg-blue-600 rounded"></span>项目背景与挑战
        </h2>
        <p class="text-slate-600 leading-relaxed mb-6">
          随着城市规模的快速扩张，该直辖市面临着空前的管理压力：交通拥堵、排水泄洪、突发事件响应等信息分散在不同的委办局，数据孤岛现象严重。传统二维地图已无法满足“精细化、厘米级”的调度需求。
        </p>
        <p class="text-slate-600 leading-relaxed italic border-l-4 border-slate-200 pl-6 py-2">
          “我们需要一个能够‘呼吸’、能‘实时对映’真实物理世界的数字映射，让决策者能够在一块屏幕上掌握整座城市的脉动。” —— 市政管理负责人
        </p>
      </div>
      <div class="mb-20">
        <h2 class="text-2xl font-bold mb-6 flex items-center gap-3">
          <span class="w-1 h-6 bg-blue-600 rounded"></span>智创未来解决方案
        </h2>
        <div class="space-y-12">
          <div class="flex gap-8">
            <div class="w-12 h-12 bg-slate-100 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-slate-400">01</div>
            <div>
              <h4 class="text-lg font-bold mb-2">多源数据融合中台</h4>
              <p class="text-slate-500 text-sm">打通了水利、交通、气象、公安等12个部门的实时接口，统一数据协议，实现PB级实时数据湖构建。</p>
            </div>
          </div>
          <div class="flex gap-8">
            <div class="w-12 h-12 bg-slate-100 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-slate-400">02</div>
            <div>
              <h4 class="text-lg font-bold mb-2">高保真数字孪生底座</h4>
              <p class="text-slate-500 text-sm">利用Lidar点云扫描结合UE5引擎，对1500平方公里核心区进行了1:1建模，支持四季晨昏效果与实时天气模拟。</p>
            </div>
          </div>
          <div class="flex gap-8">
            <div class="w-12 h-12 bg-slate-100 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-slate-400">03</div>
            <div>
              <h4 class="text-lg font-bold mb-2">AI辅助决策引擎</h4>
              <p class="text-slate-500 text-sm">内置200+种预案模型，针对火警、内涝等突发事件，AI可秒级自动推荐周边最优救援路径与排涝泵站开启方案。</p>
            </div>
          </div>
        </div>
      </div>
      <div class="mb-20">
        <h2 class="text-2xl font-bold mb-6 flex items-center gap-3">
          <span class="w-1 h-6 bg-blue-600 rounded"></span>落地成果与价值
        </h2>
        <div class="grid grid-cols-2 gap-4">
          <div class="bg-blue-600 text-white p-8 rounded-2xl">
            <div class="text-3xl font-bold mb-2">40% ↑</div>
            <div class="text-blue-100 text-xs font-medium uppercase tracking-wider">市政事件处置效率</div>
          </div>
          <div class="bg-slate-900 text-white p-8 rounded-2xl">
            <div class="text-3xl font-bold mb-2">15 Mins ↓</div>
            <div class="text-slate-400 text-xs font-medium uppercase tracking-wider">早高峰平均拥堵时长</div>
          </div>
        </div>
      </div>
    </section>
    <!-- 下一个案例 -->
    <section class="py-20 bg-slate-50">
      <div class="max-w-5xl mx-auto px-4 text-center">
        <h4 class="text-slate-400 text-sm mb-6">阅读下一个案例</h4>
        <a class="text-3xl font-bold hover:text-blue-600 transition-colors" href="#">某合资汽车品牌 AI 质量检测生产线 →</a>
      </div>
    </section>
    <footer class="py-12 border-t border-slate-100 text-center">
      <router-link class="text-slate-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-2" to="/projects">
        <iconify-icon icon="lucide:layout-grid"></iconify-icon> 返回案例中心
      </router-link>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'CaseDetailView'
}
</script>