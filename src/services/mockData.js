// 模拟数据 - 用于后端未连接时的回退数据
export const mockData = {
  home: {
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
  
  solutions: {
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
    ]
  },
  
  projects: {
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
    categories: ['全部项目', '智慧城市', '工业制造', '金融科技', '零售物流']
  },
  
  news: {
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
    ]
  },
  
  about: {
    company: {
      name: '智创未来科技（上海）有限公司',
      founded: '2011年',
      location: '上海市浦东新区张江高科技园区',
      description: '专注于企业级数字化转型解决方案，用科技的力量创造无限可能。'
    },
    stats: [
      { value: '15+', label: '行业深耕年限' },
      { value: '500+', label: '成功交付项目' },
      { value: '120+', label: '核心软著专利' },
      { value: '30+', label: '覆盖全球城市' }
    ],
    milestones: [
      { year: '2011', event: '公司成立，专注于企业信息化服务' },
      { year: '2015', event: '推出首款AI视觉检测产品' },
      { year: '2018', event: '获得国家高新技术企业认证' },
      { year: '2020', event: '数字孪生平台正式商用' },
      { year: '2023', event: '入选中国数字化转型服务商50强' }
    ]
  }
};