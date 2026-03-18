// TikTok短视频带货和跨境电商知识题库
// 示例题目，实际应用中应该有约3000道题目
// 这里提供部分示例，实际部署时需要扩展

export const questions = [
  // TikTok短视频带货相关题目
  {
    id: 1,
    type: 'single',
    question: 'TikTok短视频带货中，以下哪个时间段发布视频效果最佳？',
    options: [
      '凌晨2-4点',
      '中午11-13点',
      '晚上19-21点',
      '深夜23-1点'
    ],
    correctAnswer: 2
  },
  {
    id: 2,
    type: 'single',
    question: '在TikTok短视频中，黄金前3秒的主要作用是什么？',
    options: [
      '展示产品细节',
      '吸引用户停留',
      '展示购买链接',
      '播放背景音乐'
    ],
    correctAnswer: 1
  },
  {
    id: 3,
    type: 'multiple',
    question: 'TikTok短视频带货中，以下哪些因素会影响视频的推荐算法？（多选）',
    options: [
      '完播率',
      '互动率（点赞、评论、分享）',
      '关注率',
      '发布时间'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 4,
    type: 'single',
    question: 'TikTok直播带货中，"憋单"的主要目的是什么？',
    options: [
      '减少库存',
      '制造抢购氛围',
      '测试产品',
      '增加粉丝'
    ],
    correctAnswer: 1
  },
  {
    id: 5,
    type: 'single',
    question: 'TikTok短视频带货中，以下哪种内容更容易被推荐？',
    options: [
      '纯产品展示',
      '情景化剧情',
      '图片轮播',
      '文字说明'
    ],
    correctAnswer: 1
  },
  {
    id: 6,
    type: 'multiple',
    question: 'TikTok短视频带货中，以下哪些是有效提升转化率的方法？（多选）',
    options: [
      '设置悬念',
      '展示痛点',
      '提供解决方案',
      '引导评论互动'
    ],
    correctAnswer: [0, 1, 2, 3]
  },
  {
    id: 7,
    type: 'single',
    question: 'TikTok直播带货中，主播的"人设"应该如何打造？',
    options: [
      '高大上专家形象',
      '真实亲和邻家形象',
      '严肃专业形象',
      '奢华富足形象'
    ],
    correctAnswer: 1
  },
  {
    id: 8,
    type: 'single',
    question: 'TikTok短视频带货中，BGM的选择应该遵循什么原则？',
    options: [
      '越响越好',
      '越新越好',
      '与内容氛围匹配',
      '一定要用热门音乐'
    ],
    correctAnswer: 2
  },
  {
    id: 9,
    type: 'multiple',
    question: 'TikTok短视频带货中，以下哪些是有效的评论区运营方法？（多选）',
    options: [
      '及时回复评论',
      '引导用户提问',
      '置顶优质评论',
      '删除所有负面评论'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 10,
    type: 'single',
    question: 'TikTok直播带货中，"逼单"最有效的时间点是什么？',
    options: [
      '直播刚开始时',
      '直播中期',
      '直播结束前15分钟',
      '任何时候都可以'
    ],
    correctAnswer: 2
  },
  // 跨境电商相关题目
  {
    id: 11,
    type: 'single',
    question: '跨境电商中，以下哪个是B2B平台？',
    options: [
      'Amazon',
      'Alibaba',
      'Shopee',
      'Lazada'
    ],
    correctAnswer: 1
  },
  {
    id: 12,
    type: 'single',
    question: '跨境电商物流中，"FBA"指的是什么？',
    options: [
      'Freight Brokerage Agency',
      'Fulfillment by Amazon',
      'Foreign Business Association',
      'Free Before Arrival'
    ],
    correctAnswer: 1
  },
  {
    id: 13,
    type: 'multiple',
    question: '跨境电商中，以下哪些因素会影响产品定价？（多选）',
    options: [
      '产品成本',
      '物流费用',
      '平台佣金',
      '竞争对手价格'
    ],
    correctAnswer: [0, 1, 2, 3]
  },
  {
    id: 14,
    type: 'single',
    question: '跨境电商选品中，以下哪个因素最应该优先考虑？',
    options: [
      '产品外观好看',
      '产品利润空间',
      '产品价格便宜',
      '产品产地中国'
    ],
    correctAnswer: 1
  },
  {
    id: 15,
    type: 'single',
    question: '跨境电商中，"Drop Shipping"（一件代发）的主要优势是什么？',
    options: [
      '产品质量更好',
      '物流速度更快',
      '库存压力小',
      '利润更高'
    ],
    correctAnswer: 2
  },
  {
    id: 16,
    type: 'multiple',
    question: '跨境电商中，以下哪些是有效的产品标题优化方法？（多选）',
    options: [
      '包含核心关键词',
      '准确描述产品',
      '使用品牌名称',
      '堆砌无关关键词'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 17,
    type: 'single',
    question: '跨境电商中，"SKU"是指什么？',
    options: [
      'Stock Keeping Unit',
      'Standard Keeping Unit',
      'Sales Keeping Unit',
      'Special Keeping Unit'
    ],
    correctAnswer: 0
  },
  {
    id: 18,
    type: 'single',
    question: '跨境电商中，以下哪个平台主要面向东南亚市场？',
    options: [
      'Amazon',
      'Shopee',
      'eBay',
      'Walmart'
    ],
    correctAnswer: 1
  },
  {
    id: 19,
    type: 'multiple',
    question: '跨境电商中，以下哪些是提高产品转化的有效方法？（多选）',
    options: [
      '优化产品图片',
      '完善产品描述',
      '获取更多好评',
      '降低产品质量'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 20,
    type: 'single',
    question: '跨境电商中，"ROI"是指什么？',
    options: [
      'Rate of Investment',
      'Return on Investment',
      'Rate of Interest',
      'Return on Income'
    ],
    correctAnswer: 1
  },
  // TikTok Shop相关题目
  {
    id: 21,
    type: 'single',
    question: 'TikTok Shop中，"小黄车"的主要功能是什么？',
    options: [
      '购物车功能',
      '购物链接展示',
      '收藏商品',
      '查看订单'
    ],
    correctAnswer: 1
  },
  {
    id: 22,
    type: 'single',
    question: 'TikTok Shop中，"达人带货"的主要优势是什么？',
    options: [
      '成本低',
      '转化率高',
      '流量精准',
      '以上都是'
    ],
    correctAnswer: 3
  },
  {
    id: 23,
    type: 'multiple',
    question: 'TikTok Shop中，以下哪些是有效提升店铺权重的方法？（多选）',
    options: [
      '提高发货速度',
      '降低退货率',
      '提升好评率',
      '增加店铺流量'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 24,
    type: 'single',
    question: 'TikTok Shop中，"橱窗"的主要作用是什么？',
    options: [
      '展示所有商品',
      '展示热销商品',
      '展示新商品',
      '展示特价商品'
    ],
    correctAnswer: 1
  },
  {
    id: 25,
    type: 'single',
    question: 'TikTok Shop中，"精选联盟"的主要功能是什么？',
    options: [
      '商品推荐',
      '达人带货',
      '广告投放',
      '数据分析'
    ],
    correctAnswer: 1
  },
  {
    id: 26,
    type: 'multiple',
    question: 'TikTok Shop中，以下哪些是优化产品主图的方法？（多选）',
    options: [
      '高清清晰',
      '展示产品多角度',
      '突出产品卖点',
      '添加水印'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 27,
    type: 'single',
    question: 'TikTok Shop中，"订单转化率"如何计算？',
    options: [
      '订单数/访客数',
      '订单数/商品数',
      '访客数/订单数',
      '商品数/订单数'
    ],
    correctAnswer: 0
  },
  {
    id: 28,
    type: 'single',
    question: 'TikTok Shop中，"商品卡"的主要功能是什么？',
    options: [
      '商品展示',
      '商品搜索',
      '商品推荐',
      '商品收藏'
    ],
    correctAnswer: 0
  },
  {
    id: 29,
    type: 'multiple',
    question: 'TikTok Shop中，以下哪些是有效的促销策略？（多选）',
    options: [
      '限时折扣',
      '满减优惠',
      '买赠活动',
      '提高商品原价'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 30,
    type: 'single',
    question: 'TikTok Shop中，"店铺装修"的主要目的是什么？',
    options: [
      '提高美观度',
      '提升用户信任',
      '增加商品展示',
      '提高搜索排名'
    ],
    correctAnswer: 1
  },
  // 内容创作相关题目
  {
    id: 31,
    type: 'single',
    question: '短视频内容创作中，"钩子"（Hook）的主要作用是什么？',
    options: [
      '展示产品',
      '吸引用户继续观看',
      '增加点赞',
      '提高分享'
    ],
    correctAnswer: 1
  },
  {
    id: 32,
    type: 'single',
    question: '短视频剪辑中，"转场"的主要目的是什么？',
    options: [
      '增加时长',
      '使视频更流畅',
      '增加特效',
      '提高画质'
    ],
    correctAnswer: 1
  },
  {
    id: 33,
    type: 'multiple',
    question: '短视频拍摄中，以下哪些是提升画面质量的方法？（多选）',
    options: [
      '使用稳定器',
      '保证充足光线',
      '选择合适的构图',
      '使用手机自带相机'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 34,
    type: 'single',
    question: '短视频脚本创作中，"金字塔结构"是指什么？',
    options: [
      '从整体到细节',
      '从细节到整体',
      '从问题到解决方案',
      '从解决方案到问题'
    ],
    correctAnswer: 0
  },
  {
    id: 35,
    type: 'single',
    question: '短视频内容中，"情感共鸣"为什么重要？',
    options: [
      '增加完播率',
      '提高互动率',
      '促进传播',
      '以上都是'
    ],
    correctAnswer: 3
  },
  {
    id: 36,
    type: 'multiple',
    question: '短视频文案创作中，以下哪些是有效的开头方式？（多选）',
    options: [
      '提问式开头',
      '悬念式开头',
      '数据式开头',
      '长篇大论'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 37,
    type: 'single',
    question: '短视频封面设计的主要目的是什么？',
    options: [
      '展示产品',
      '吸引点击',
      '展示主播',
      '展示价格'
    ],
    correctAnswer: 1
  },
  {
    id: 38,
    type: 'single',
    question: '短视频内容中，"反差"手法的主要作用是什么？',
    options: [
      '增加趣味性',
      '引发好奇',
      '强化记忆',
      '以上都是'
    ],
    correctAnswer: 3
  },
  {
    id: 39,
    type: 'multiple',
    question: '短视频发布后，以下哪些是有效的互动维护方法？（多选）',
    options: [
      '及时回复评论',
      '感谢点赞用户',
      '引导关注',
      '无视评论'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 40,
    type: 'single',
    question: '短视频创作中，"用户痛点"是指什么？',
    options: [
      '用户喜欢的',
      '用户不喜欢的',
      '用户需要解决的问题',
      '用户觉得有趣的'
    ],
    correctAnswer: 2
  },
  // 数据分析相关题目
  {
    id: 41,
    type: 'single',
    question: 'TikTok数据分析中，"完播率"是指什么？',
    options: [
      '看完视频的人数占比',
      '点赞人数占比',
      '评论人数占比',
      '分享人数占比'
    ],
    correctAnswer: 0
  },
  {
    id: 42,
    type: 'single',
    question: 'TikTok数据分析中，"互动率"如何计算？',
    options: [
      '(点赞+评论+分享)/播放量',
      '(点赞+评论)/播放量',
      '(评论+分享)/播放量',
      '点赞/播放量'
    ],
    correctAnswer: 0
  },
  {
    id: 43,
    type: 'multiple',
    question: 'TikTok数据分析中，以下哪些指标需要重点关注？（多选）',
    options: [
      '完播率',
      '互动率',
      '转粉率',
      '播放量'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 44,
    type: 'single',
    question: '直播数据分析中，"停留时长"反映了什么？',
    options: [
      '观众对直播的兴趣',
      '主播的颜值',
      '直播的画质',
      '直播的音质'
    ],
    correctAnswer: 0
  },
  {
    id: 45,
    type: 'single',
    question: '电商数据分析中，"客单价"是指什么？',
    options: [
      '平均每个订单的金额',
      '每个用户的消费额',
      '商品的平均价格',
      '每个访客的消费额'
    ],
    correctAnswer: 0
  },
  {
    id: 46,
    type: 'multiple',
    question: '数据分析中，以下哪些是A/B测试的关键要素？（多选）',
    options: [
      '单一变量',
      '样本量足够',
      '测试时间相同',
      '随机分配'
    ],
    correctAnswer: [0, 1, 2, 3]
  },
  {
    id: 47,
    type: 'single',
    question: 'TikTok数据分析中，"转粉率"过低可能的原因是什么？',
    options: [
      '内容质量低',
      '发布时间不对',
      '账号定位不清晰',
      '以上都是'
    ],
    correctAnswer: 3
  },
  {
    id: 48,
    type: 'single',
    question: '电商数据分析中，"复购率"反映的是什么？',
    options: [
      '用户的忠诚度',
      '产品的质量',
      '物流的速度',
      '服务的态度'
    ],
    correctAnswer: 0
  },
  {
    id: 49,
    type: 'multiple',
    question: '通过数据分析，可以优化以下哪些方面？（多选）',
    options: [
      '内容策略',
      '产品选择',
      '发布时间',
      '目标受众'
    ],
    correctAnswer: [0, 1, 2, 3]
  },
  {
    id: 50,
    type: 'single',
    question: 'TikTok数据分析中，"流量池"是指什么？',
    options: [
      '视频的播放量范围',
      '粉丝数量',
      '商品库存',
      '订单数量'
    ],
    correctAnswer: 0
  },
  // 运营策略相关题目
  {
    id: 51,
    type: 'single',
    question: 'TikTok账号运营中，"垂直度"是指什么？',
    options: [
      '账号发布内容的专注度',
      '视频的垂直拍摄',
      '账号的粉丝数量',
      '账号的年龄'
    ],
    correctAnswer: 0
  },
  {
    id: 52,
    type: 'single',
    question: 'TikTok账号运营中，"矩阵号"的主要目的是什么？',
    options: [
      '增加粉丝数',
      '提高账号安全性',
      '扩大覆盖面',
      '分散风险'
    ],
    correctAnswer: 2
  },
  {
    id: 53,
    type: 'multiple',
    question: 'TikTok账号涨粉策略中，以下哪些是有效的方法？（多选）',
    options: [
      '持续输出优质内容',
      '参与热门话题',
      '互动粉丝',
      '购买粉丝'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 54,
    type: 'single',
    question: 'TikTok内容更新频率应该如何安排？',
    options: [
      '越多越好',
      '每天1-2条',
      '每周1-2条',
      '每月1-2条'
    ],
    correctAnswer: 1
  },
  {
    id: 55,
    type: 'single',
    question: 'TikTok账号运营中，"爆款"内容的特点是什么？',
    options: [
      '时长越长越好',
      '画质越高越好',
      '能引发用户共鸣',
      '特效越多越好'
    ],
    correctAnswer: 2
  },
  {
    id: 56,
    type: 'multiple',
    question: 'TikTok账号运营中，以下哪些是规避限流的方法？（多选）',
    options: [
      '遵守平台规则',
      '避免违规内容',
      '保持原创',
      '频繁更改账号信息'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 57,
    type: 'single',
    question: 'TikTok账号运营中，"私域流量"的主要价值是什么？',
    options: [
      '增加播放量',
      '提高转化率和复购率',
      '提高粉丝数',
      '增加互动率'
    ],
    correctAnswer: 1
  },
  {
    id: 58,
    type: 'single',
    question: 'TikTok账号运营中，"账号权重"受哪些因素影响？',
    options: [
      '只受播放量影响',
      '只受粉丝数影响',
      '受多方面综合影响',
      '只受互动率影响'
    ],
    correctAnswer: 2
  },
  {
    id: 59,
    type: 'multiple',
    question: 'TikTok账号变现方式有哪些？（多选）',
    options: [
      '广告分成',
      '直播带货',
      '橱窗带货',
      '知识付费'
    ],
    correctAnswer: [0, 1, 2, 3]
  },
  {
    id: 60,
    type: 'single',
    question: 'TikTok账号运营中，"精细化运营"的核心是什么？',
    options: [
      '增加内容数量',
      '提升内容质量和用户体验',
      '增加粉丝数量',
      '提高播放量'
    ],
    correctAnswer: 1
  },
  // 更多题目可以继续添加...
  {
    id: 61,
    type: 'single',
    question: '在TikTok短视频中，使用"挑战赛"（Challenge）的主要目的是什么？',
    options: [
      '增加视频时长',
      '提高视频播放量',
      '展示产品细节',
      '测试新功能'
    ],
    correctAnswer: 1
  },
  {
    id: 62,
    type: 'single',
    question: 'TikTok直播中，"福袋"的主要作用是什么？',
    options: [
      '增加互动',
      '延长观看时长',
      '提升直播间热度',
      '以上都是'
    ],
    correctAnswer: 3
  },
  {
    id: 63,
    type: 'multiple',
    question: '跨境电商物流中，以下哪些是时效较快的方式？（多选）',
    options: [
      '海运',
      '空运',
      '专线物流',
      '邮政小包'
    ],
    correctAnswer: [1, 2]
  },
  {
    id: 64,
    type: 'single',
    question: 'TikTok Shop中，"联盟营销"的主要优势是什么？',
    options: [
      '成本低',
      '按效果付费',
      '扩大销售渠道',
      '以上都是'
    ],
    correctAnswer: 3
  },
  {
    id: 65,
    type: 'single',
    question: '短视频内容创作中，"用户视角"的重要性体现在哪里？',
    options: [
      '让用户感觉真实',
      '让用户产生共鸣',
      '让用户更容易理解',
      '以上都是'
    ],
    correctAnswer: 3
  },
  {
    id: 66,
    type: 'multiple',
    question: 'TikTok数据分析中，以下哪些维度可以进行用户画像分析？（多选）',
    options: [
      '年龄',
      '性别',
      '地域',
      '兴趣偏好'
    ],
    correctAnswer: [0, 1, 2, 3]
  },
  {
    id: 67,
    type: 'single',
    question: '跨境电商中，"选品"的核心原则是什么？',
    options: [
      '选择便宜的',
      '选择好看的',
      '选择有市场需求的',
      '选择热门的'
    ],
    correctAnswer: 2
  },
  {
    id: 68,
    type: 'single',
    question: 'TikTok短视频中，"节奏"把控为什么重要？',
    options: [
      '防止用户流失',
      '提高完播率',
      '增强观看体验',
      '以上都是'
    ],
    correctAnswer: 3
  },
  {
    id: 69,
    type: 'multiple',
    question: '直播带货中，以下哪些是有效的互动技巧？（多选）',
    options: [
      '称呼粉丝昵称',
      '回复评论',
      '发起投票',
      '设置抽奖'
    ],
    correctAnswer: [0, 1, 2, 3]
  },
  {
    id: 70,
    type: 'single',
    question: '跨境电商中，"本地化"运营的重要性体现在哪里？',
    options: [
      '降低物流成本',
      '提高用户接受度',
      '增加产品种类',
      '提高搜索排名'
    ],
    correctAnswer: 1
  },
  {
    id: 71,
    type: 'single',
    question: 'TikTok短视频中，"封面党"为什么不可取？',
    options: [
      '容易违规',
      '降低信任度',
      '影响账号权重',
      '以上都是'
    ],
    correctAnswer: 3
  },
  {
    id: 72,
    type: 'single',
    question: '直播带货中，"话术"应该遵循什么原则？',
    options: [
      '越复杂越好',
      '越专业越好',
      '简洁明了有吸引力',
      '越多越好'
    ],
    correctAnswer: 2
  },
  {
    id: 73,
    type: 'multiple',
    question: 'TikTok账号运营中，以下哪些是优化账号信息的方法？（多选）',
    options: [
      '完善头像和昵称',
      '清晰的账号简介',
      '设置联系方式',
      '隐藏所有信息'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 74,
    type: 'single',
    question: '跨境电商中，"品牌出海"应该注意什么？',
    options: [
      '只注重产品',
      '注重品牌形象和用户口碑',
      '降低价格',
      '增加广告投放'
    ],
    correctAnswer: 1
  },
  {
    id: 75,
    type: 'single',
    question: '短视频内容中，"故事化"表达的优势是什么？',
    options: [
      '增加趣味性',
      '提高记忆度',
      '引发情感共鸣',
      '以上都是'
    ],
    correctAnswer: 3
  },
  {
    id: 76,
    type: 'multiple',
    question: 'TikTok直播中，"预热"的作用是什么？（多选）',
    options: [
      '吸引粉丝关注',
      '提高开播人气',
      '预热产品',
      '测试网络'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 77,
    type: 'single',
    question: '跨境电商中，"清关"是指什么？',
    options: [
      '清理库存',
      '通关手续',
      '清理客户',
      '清理订单'
    ],
    correctAnswer: 1
  },
  {
    id: 78,
    type: 'single',
    question: '短视频创作中，"热点追踪"为什么重要？',
    options: [
      '获得更多流量',
      '提高内容新鲜度',
      '增加用户参与',
      '以上都是'
    ],
    correctAnswer: 3
  },
  {
    id: 79,
    type: 'multiple',
    question: '直播带货中，以下哪些是提高转化的有效方法？（多选）',
    options: [
      '展示产品细节',
      '对比使用前后',
      '强调优惠力度',
      '制造紧迫感'
    ],
    correctAnswer: [0, 1, 2, 3]
  },
  {
    id: 80,
    type: 'single',
    question: 'TikTok Shop中，"客服"的重要性体现在哪里？',
    options: [
      '节省时间',
      '提高用户体验和转化率',
      '增加工作量',
      '提高成本'
    ],
    correctAnswer: 1
  },
  {
    id: 81,
    type: 'single',
    question: '短视频中，"字幕"的重要性是什么？',
    options: [
      '增加美观',
      '提高观看体验和完播率',
      '增加时长',
      '展示品牌'
    ],
    correctAnswer: 1
  },
  {
    id: 82,
    type: 'single',
    question: '跨境电商中，"退换货"政策应该注意什么？',
    options: [
      '不接受退换货',
      '制定清晰的退换货政策',
      '随意接受退换货',
      '让平台决定'
    ],
    correctAnswer: 1
  },
  {
    id: 83,
    type: 'multiple',
    question: 'TikTok短视频中，以下哪些是有效的引流方法？（多选）',
    options: [
      '参与热门话题',
      '@好友',
      '使用热门音乐',
      '购买流量'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 84,
    type: 'single',
    question: '直播带货中，"复盘"的重要性是什么？',
    options: [
      '浪费时间',
      '总结经验优化下次直播',
      '增加工作量',
      '没有意义'
    ],
    correctAnswer: 1
  },
  {
    id: 85,
    type: 'single',
    question: '跨境电商中，"关键词"优化的重要性是什么？',
    options: [
      '提高搜索排名',
      '提高产品展示',
      '增加流量',
      '以上都是'
    ],
    correctAnswer: 3
  },
  {
    id: 86,
    type: 'multiple',
    question: 'TikTok账号运营中，以下哪些是避免封号的方法？（多选）',
    options: [
      '遵守平台规则',
      '避免违规内容',
      '不要刷数据',
      '频繁更换设备'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 87,
    type: 'single',
    question: '短视频中，"滤镜"应该怎么用？',
    options: [
      '越多越好',
      '越浓越好',
      '适度使用符合内容风格',
      '不要用'
    ],
    correctAnswer: 2
  },
  {
    id: 88,
    type: 'single',
    question: '直播带货中，"产品组合"策略的目的是什么？',
    options: [
      '增加产品种类',
      '提高客单价',
      '展示更多产品',
      '满足所有需求'
    ],
    correctAnswer: 1
  },
  {
    id: 89,
    type: 'multiple',
    question: 'TikTok短视频中，以下哪些是提高完播率的方法？（多选）',
    options: [
      '黄金前3秒吸引',
      '控制视频时长',
      '保持内容节奏',
      '增加悬念'
    ],
    correctAnswer: [0, 1, 2, 3]
  },
  {
    id: 90,
    type: 'single',
    question: '跨境电商中，"支付"体验如何优化？',
    options: [
      '只支持一种支付方式',
      '提供多种本地支付方式',
      '不支持在线支付',
      '只支持现金'
    ],
    correctAnswer: 1
  },
  {
    id: 91,
    type: 'single',
    question: '短视频创作中，"系列化"内容的优势是什么？',
    options: [
      '节省时间',
      '增加粉丝粘性',
      '提高制作难度',
      '降低质量'
    ],
    correctAnswer: 1
  },
  {
    id: 92,
    type: 'single',
    question: '直播带货中，"氛围营造"为什么重要？',
    options: [
      '增加观赏性',
      '提高用户购买欲望',
      '延长观看时长',
      '以上都是'
    ],
    correctAnswer: 3
  },
  {
    id: 93,
    type: 'multiple',
    question: '跨境电商中，以下哪些是提高信任度的方法？（多选）',
    options: [
      '提供真实产品信息',
      '获取真实好评',
      '快速响应客服',
      '虚假宣传'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 94,
    type: 'single',
    question: 'TikTok短视频中，"音乐版权"需要注意什么？',
    options: [
      '随便用',
      '使用平台音乐库',
      '自己制作',
      '不用音乐'
    ],
    correctAnswer: 1
  },
  {
    id: 95,
    type: 'single',
    question: '直播带货中，"时间管理"为什么重要？',
    options: [
      '控制直播时长',
      '保证内容质量',
      '避免主播疲劳',
      '以上都是'
    ],
    correctAnswer: 3
  },
  {
    id: 96,
    type: 'multiple',
    question: 'TikTok账号运营中，以下哪些是有效的内容分发策略？（多选）',
    options: [
      '多平台分发',
      '定时发布',
      '针对性内容',
      '只发一个平台'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 97,
    type: 'single',
    question: '跨境电商中，"税务"问题应该注意什么？',
    options: [
      '不关心',
      '了解目标市场税务政策',
      '按国内税法',
      '让平台处理'
    ],
    correctAnswer: 1
  },
  {
    id: 98,
    type: 'single',
    question: '短视频创作中，"创意"从哪里来？',
    options: [
      '借鉴同行',
      '用户需求',
      '生活灵感',
      '以上都是'
    ],
    correctAnswer: 3
  },
  {
    id: 99,
    type: 'multiple',
    question: '直播带货中，以下哪些是提高留存率的方法？（多选）',
    options: [
      '优质内容',
      '互动福利',
      '固定直播时间',
      '忽略观众'
    ],
    correctAnswer: [0, 1, 2]
  },
  {
    id: 100,
    type: 'single',
    question: 'TikTok短视频和直播带货的成功关键是什么？',
    options: [
      '运气',
      '持续学习和优化',
      '购买流量',
      '抄袭爆款'
    ],
    correctAnswer: 1
  }
];

// 注意：实际应用中应该扩展到约3000道题目
// 可以按照以下比例分配：
// - TikTok短视频带货知识：40%
// - 跨境电商知识：30%
// - TikTok Shop运营：15%
// - 内容创作技巧：10%
// - 数据分析：5%
