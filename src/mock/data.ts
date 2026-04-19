import type { AttractionItem, RouteItem } from './types'

export const attractions: AttractionItem[] = [
  {
    id: 1,
    name: '故宫博物院',
    cover:
      'linear-gradient(135deg, rgba(74, 17, 17, 0.52), rgba(212, 162, 76, 0.22)), url(https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80)',
    banners: [
      'linear-gradient(135deg, rgba(74, 17, 17, 0.52), rgba(212, 162, 76, 0.22)), url(https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80)',
      'linear-gradient(135deg, rgba(74, 17, 17, 0.42), rgba(212, 162, 76, 0.18)), url(https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1200&q=80)'
    ],
    category: '历史文化',
    district: '东城区',
    tags: ['世界文化遗产', '北京必打卡', '皇家建筑'],
    rating: 4.9,
    hot: true,
    price: '淡季40元起，旺季60元起',
    address: '北京市东城区景山前街4号',
    openTime: '08:30 - 17:00，周一闭馆',
    playTime: '4-6小时',
    intro:
      '故宫是北京最具代表性的历史地标，适合第一次来北京的游客深入了解明清皇家建筑与文物。',
    highlights: ['午门与太和殿轴线建筑群', '珍宝馆与钟表馆', '角楼与红墙长廊'],
    traffic: ['地铁1号线天安门东站步行可达', '建议早到，优先预约门票'],
    tips: ['旺季建议提前7天预约', '穿舒适鞋，步行距离较长', '可搭配景山公园俯瞰故宫全景'],
    foods: ['护国寺小吃', '王府井传统京味餐厅']
  },
  {
    id: 2,
    name: '天安门广场',
    cover:
      'linear-gradient(135deg, rgba(74, 17, 17, 0.45), rgba(212, 162, 76, 0.18)), url(https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80)',
    banners: [
      'linear-gradient(135deg, rgba(74, 17, 17, 0.45), rgba(212, 162, 76, 0.18)), url(https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80)'
    ],
    category: '城市地标',
    district: '东城区',
    tags: ['升旗仪式', '地标打卡', '免费'],
    rating: 4.8,
    hot: true,
    price: '免费，部分区域需预约',
    address: '北京市东城区东长安街',
    openTime: '全天开放，安检后进入',
    playTime: '1-2小时',
    intro:
      '天安门广场是北京的城市名片，适合清晨看升旗或与故宫安排为同一条游览路线。',
    highlights: ['升旗与降旗仪式', '人民英雄纪念碑', '国家博物馆外景'],
    traffic: ['地铁1号线天安门东站或西站', '高峰期安检排队时间较长'],
    tips: ['携带身份证件', '尽量避开重大节假日高峰', '建议清晨到达'],
    foods: ['前门鲜鱼口小吃街', '大栅栏传统餐馆']
  },
  {
    id: 3,
    name: '八达岭长城',
    cover:
      'linear-gradient(135deg, rgba(74, 17, 17, 0.42), rgba(212, 162, 76, 0.15)), url(https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=80)',
    banners: [
      'linear-gradient(135deg, rgba(74, 17, 17, 0.42), rgba(212, 162, 76, 0.15)), url(https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=80)'
    ],
    category: '历史文化',
    district: '延庆区',
    tags: ['长城', '经典景区', '自然景观'],
    rating: 4.8,
    hot: true,
    price: '40元起',
    address: '北京市延庆区军都山关沟古道北口',
    openTime: '07:30 - 16:30',
    playTime: '4-5小时',
    intro:
      '八达岭长城适合安排为半日或一日出行，是来北京必体验的代表性历史景观。',
    highlights: ['北八楼视野开阔', '长城缆车体验', '山势雄伟适合拍照'],
    traffic: ['可乘高铁到八达岭长城站', '自驾或旅游专线车较方便'],
    tips: ['建议避开中午暴晒时段', '春秋两季体感最佳', '上城墙注意防滑'],
    foods: ['延庆农家菜', '长城景区周边简餐']
  },
  {
    id: 4,
    name: '颐和园',
    cover:
      'linear-gradient(135deg, rgba(74, 17, 17, 0.36), rgba(212, 162, 76, 0.18)), url(https://images.unsplash.com/photo-1605942825248-c11d7c0d747c?auto=format&fit=crop&w=1200&q=80)',
    banners: [
      'linear-gradient(135deg, rgba(74, 17, 17, 0.36), rgba(212, 162, 76, 0.18)), url(https://images.unsplash.com/photo-1605942825248-c11d7c0d747c?auto=format&fit=crop&w=1200&q=80)'
    ],
    category: '皇家园林',
    district: '海淀区',
    tags: ['昆明湖', '皇家园林', '赏景散步'],
    rating: 4.8,
    hot: true,
    price: '30元起',
    address: '北京市海淀区新建宫门路19号',
    openTime: '06:00 - 20:00',
    playTime: '3-5小时',
    intro:
      '颐和园以湖山景观和长廊闻名，适合轻松慢游，节奏比故宫更舒展。',
    highlights: ['长廊彩绘', '佛香阁远眺', '昆明湖乘船'],
    traffic: ['地铁4号线北宫门站', '园区较大建议提前规划路线'],
    tips: ['夏秋景观最佳', '可租讲解器', '穿舒适鞋便于步行'],
    foods: ['苏州街茶点', '中关村商圈餐饮']
  },
  {
    id: 5,
    name: '天坛公园',
    cover:
      'linear-gradient(135deg, rgba(74, 17, 17, 0.34), rgba(212, 162, 76, 0.16)), url(https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1200&q=80)',
    banners: [
      'linear-gradient(135deg, rgba(74, 17, 17, 0.34), rgba(212, 162, 76, 0.16)), url(https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1200&q=80)'
    ],
    category: '历史文化',
    district: '东城区',
    tags: ['祈年殿', '世界遗产', '中轴线'],
    rating: 4.7,
    hot: true,
    price: '联票28元起',
    address: '北京市东城区天坛东里甲1号',
    openTime: '06:30 - 22:00',
    playTime: '2-3小时',
    intro:
      '天坛是祭天建筑群代表，景观开阔，适合摄影和了解古代礼制文化。',
    highlights: ['祈年殿建筑之美', '回音壁', '公园晨练氛围'],
    traffic: ['地铁5号线天坛东门站', '可与前门区域串联游玩'],
    tips: ['上午光线更适合拍照', '联票更适合首次游玩', '部分区域需二次验票'],
    foods: ['天坛北门老北京小吃', '前门涮肉']
  },
  {
    id: 6,
    name: '南锣鼓巷',
    cover:
      'linear-gradient(135deg, rgba(74, 17, 17, 0.32), rgba(212, 162, 76, 0.16)), url(https://images.unsplash.com/photo-1531564701487-f238224b7ce3?auto=format&fit=crop&w=1200&q=80)',
    banners: [
      'linear-gradient(135deg, rgba(74, 17, 17, 0.32), rgba(212, 162, 76, 0.16)), url(https://images.unsplash.com/photo-1531564701487-f238224b7ce3?auto=format&fit=crop&w=1200&q=80)'
    ],
    category: '胡同街区',
    district: '东城区',
    tags: ['胡同漫步', '文创小店', '美食聚集'],
    rating: 4.5,
    hot: true,
    price: '免费',
    address: '北京市东城区南锣鼓巷胡同',
    openTime: '全天开放',
    playTime: '2-3小时',
    intro:
      '南锣鼓巷适合夜游与闲逛，能快速感受北京胡同商业街区的热闹氛围。',
    highlights: ['特色胡同建筑', '文创店铺', '夜间灯光与街巷气氛'],
    traffic: ['地铁6号线或8号线南锣鼓巷站', '周末人流较大'],
    tips: ['适合傍晚到夜间游览', '避开节假日高峰', '可串联什刹海步行路线'],
    foods: ['北京酸奶', '烤肉季', '传统京味点心']
  },
  {
    id: 7,
    name: '什刹海',
    cover:
      'linear-gradient(135deg, rgba(74, 17, 17, 0.28), rgba(212, 162, 76, 0.16)), url(https://images.unsplash.com/photo-1526481280695-3c4691f2ea4e?auto=format&fit=crop&w=1200&q=80)',
    banners: [
      'linear-gradient(135deg, rgba(74, 17, 17, 0.28), rgba(212, 162, 76, 0.16)), url(https://images.unsplash.com/photo-1526481280695-3c4691f2ea4e?auto=format&fit=crop&w=1200&q=80)'
    ],
    category: '自然休闲',
    district: '西城区',
    tags: ['湖景', '夜景', '酒吧街'],
    rating: 4.6,
    hot: true,
    price: '免费',
    address: '北京市西城区羊房胡同23号附近',
    openTime: '全天开放',
    playTime: '2-3小时',
    intro:
      '什刹海集湖景、胡同和夜生活于一体，适合悠闲散步和城市夜景体验。',
    highlights: ['后海湖畔骑行散步', '恭王府周边', '夜间酒吧街氛围'],
    traffic: ['地铁8号线什刹海站', '建议与南锣鼓巷联游'],
    tips: ['夜晚更有氛围', '冬季可关注冰上项目', '热门时段较拥挤'],
    foods: ['后海烤鱼', '胡同咖啡馆', '铜锅涮肉']
  },
  {
    id: 8,
    name: '鸟巢 / 水立方',
    cover:
      'linear-gradient(135deg, rgba(74, 17, 17, 0.3), rgba(212, 162, 76, 0.18)), url(https://images.unsplash.com/photo-1555992336-03a23c7b20ee?auto=format&fit=crop&w=1200&q=80)',
    banners: [
      'linear-gradient(135deg, rgba(74, 17, 17, 0.3), rgba(212, 162, 76, 0.18)), url(https://images.unsplash.com/photo-1555992336-03a23c7b20ee?auto=format&fit=crop&w=1200&q=80)'
    ],
    category: '城市地标',
    district: '朝阳区',
    tags: ['奥运场馆', '现代建筑', '夜景'],
    rating: 4.6,
    hot: false,
    price: '联票价格以现场为准',
    address: '北京市朝阳区国家体育场南路1号',
    openTime: '10:00 - 22:00',
    playTime: '2-3小时',
    intro:
      '鸟巢和水立方是北京现代城市形象的重要组成，适合晚上打卡拍照。',
    highlights: ['场馆外立面灯光', '奥林匹克公园中轴景观', '适合亲子休闲'],
    traffic: ['地铁8号线奥体中心站或奥林匹克公园站', '夜景时段人气更高'],
    tips: ['建议傍晚抵达', '可与奥林匹克森林公园联动', '注意场馆开放安排'],
    foods: ['奥林匹克公园商圈简餐', '朝阳商场餐饮']
  }
]

export const routes: RouteItem[] = [
  {
    id: 1,
    title: '北京经典一日游',
    days: '1天',
    suitable: '第一次来北京的游客',
    budget: '人均200-400元',
    cover:
      'linear-gradient(135deg, rgba(74, 17, 17, 0.42), rgba(212, 162, 76, 0.18)), url(https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80)',
    attractions: ['天安门广场', '故宫博物院', '景山公园', '南锣鼓巷'],
    description:
      '上午从天安门广场和故宫开始，下午登景山俯瞰中轴线，傍晚转到南锣鼓巷吃小吃、看胡同夜色。'
  },
  {
    id: 2,
    title: '皇家园林慢游线',
    days: '1天',
    suitable: '喜欢风景和轻松节奏的游客',
    budget: '人均180-320元',
    cover:
      'linear-gradient(135deg, rgba(74, 17, 17, 0.36), rgba(212, 162, 76, 0.18)), url(https://images.unsplash.com/photo-1605942825248-c11d7c0d747c?auto=format&fit=crop&w=1200&q=80)',
    attractions: ['颐和园', '圆明园周边', '中关村商圈'],
    description:
      '以颐和园为主，主打散步、乘船和拍照，节奏舒适，适合家庭出游和长辈同行。'
  },
  {
    id: 3,
    title: '北京文化两日游',
    days: '2天',
    suitable: '想兼顾文化地标与城市氛围的游客',
    budget: '人均500-900元',
    cover:
      'linear-gradient(135deg, rgba(74, 17, 17, 0.38), rgba(212, 162, 76, 0.18)), url(https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=80)',
    attractions: ['故宫博物院', '天坛公园', '什刹海', '八达岭长城'],
    description:
      '第一天集中走北京中轴历史文化，第二天前往八达岭长城，整体内容完整、代表性强。'
  }
]
