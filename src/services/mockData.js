// Mock Data - Fallback data when backend is not connected
export const mockData = {
  home: {
    stats: [
      { value: '15+', label: 'Years in Industry' },
      { value: '500+', label: 'Successful Projects' },
      { value: '120+', label: 'Core Software Patents' },
      { value: '30+', label: 'Global Cities Covered' }
    ],
    capabilities: [
      {
        icon: 'hugeicons:ai-cloud',
        title: 'AI Vision Algorithm',
        description: 'High-performance computer vision solution based on deep learning, supporting real-time object detection, multi-object tracking, and complex scene recognition.',
        color: 'blue'
      },
      {
        icon: 'hugeicons:cube-01',
        title: 'Digital Twin System',
        description: 'Integrating UE5 rendering engine with real-time IoT data to build centimeter-level precision digital 3D spatial models for visual monitoring.',
        color: 'indigo'
      },
      {
        icon: 'hugeicons:cloud-server',
        title: 'Cloud-Native Architecture',
        description: 'Adopting microservices, containerization, and DevOps processes to provide highly available, elastic-scaling underlying technical support for enterprise applications.',
        color: 'cyan'
      },
      {
        icon: 'hugeicons:factory',
        title: 'Industrial Internet',
        description: 'Connecting production sites with management terminals, optimizing production processes through data analysis, reducing enterprise operating costs, and improving efficiency.',
        color: 'emerald'
      }
    ]
  },
  
  solutions: {
    solutions: [
      {
        id: 1,
        title: 'AI Vision Perception Algorithm',
        subtitle: 'Core Business 01',
        color: 'blue',
        description: 'Our self-developed "Titan Perception" algorithm model achieves millisecond-level high-precision recognition with extremely low power consumption. It supports precise data collection and analysis in complex industrial environments and low-light conditions.',
        features: [
          { label: 'Application Scenarios:', value: 'Smart factory quality inspection, drone obstacle avoidance, public safety monitoring.' },
          { label: 'Technical Highlights:', value: 'Lightweight Transformer architecture, 85% model compression rate, supports domestic chips.' }
        ],
        image: '/img/豆包.png'
      },
      {
        id: 2,
        title: 'UE5+IoT Digital Twin Platform',
        subtitle: 'Core Business 02',
        color: 'indigo',
        description: 'Combining Unreal Engine 5 (UE5) real-time rendering capabilities with Nanite geometry technology, we can build "digital cities" or "digital factories" with massive concurrent connections and physical realism.',
        features: [
          { label: 'Application Scenarios:', value: 'City Operation Center (IOC), large park intelligent operation and maintenance, power energy remote inspection.' },
          { label: 'Technical Highlights:', value: 'Distributed real-time rendering, PB-level IoT data second-level drilling, multi-terminal pixel streaming.' }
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
          { label: 'Application Scenarios:', value: 'Smart factory equipment monitoring, intelligent traffic signal control, smart building energy management.' },
          { label: 'Technical Highlights:', value: 'Containerized deployment architecture, supports Kubernetes orchestration, millisecond-level data processing capability.' }
        ],
        image: '/img/豆包 (2).png'
      }
    ],
    cases: [
      {
        id: 1,
        title: 'Smart Factory Transformation for a Large Manufacturing Enterprise',
        description: 'Through AI vision inspection and edge computing platform, we realized real-time quality inspection and predictive maintenance on the production line, increasing production efficiency by 30%.',
        image: '/img/豆包 (3).png'
      },
      {
        id: 2,
        title: 'Smart City Management Platform',
        description: 'Based on digital twin technology, we built a city operation management platform that enables real-time monitoring and intelligent scheduling in multiple fields such as transportation, energy, and environment.',
        image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/case2.jpg'
      },
      {
        id: 3,
        title: 'Smart Inspection System for Power Industry',
        description: 'Using AI vision and drone technology, we enable automatic inspection and fault detection of power lines, increasing inspection efficiency by 80% and reducing costs by 60%.',
        image: 'https://modao.cc/agent-py/media/generated_images/2026-04-07/case3.jpg'
      }
    ]
  },
  
  projects: {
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
    categories: ['All Projects', 'Smart City', 'Industrial Manufacturing', 'Fintech', 'Retail Logistics']
  },
  
  news: {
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
    ]
  },
  
  about: {
    company: {
      name: '石家庄佳诚网络技术有限公司',
      founded: '2011',
      location: 'Zhangjiang Hi-Tech Park, Pudong New District, Shanghai',
      description: 'Focused on enterprise-level digital transformation solutions, creating infinite possibilities through the power of technology.'
    },
    stats: [
      { value: '15+', label: 'Years in Industry' },
      { value: '500+', label: 'Successful Projects' },
      { value: '120+', label: 'Core Software Patents' },
      { value: '30+', label: 'Global Cities Covered' }
    ],
    milestones: [
      { year: '2011', event: 'Company established, focusing on enterprise information services' },
      { year: '2015', event: 'Launched first AI vision inspection product' },
      { year: '2018', event: 'Obtained National High-Tech Enterprise certification' },
      { year: '2020', event: 'Digital twin platform officially commercialized' },
      { year: '2023', event: 'Selected into Top 50 Digital Transformation Service Providers in China' }
    ]
  }
};