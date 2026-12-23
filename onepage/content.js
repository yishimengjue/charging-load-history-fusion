'use strict';
window.RESEARCH = {
  "papers": {
    "price": {
      "short": "价格感知充电预测",
      "year": "2026",
      "venue": "Applied Energy",
      "relation": "问题与近邻方法",
      "title": "A hybrid attention-based Seq2Seq framework for EV charging load forecasting integrating meteorological factors and price elasticity",
      "authors": "Zhou, Xiang, Li, Li, Li & Liu",
      "section": "Abstract · 价格弹性修正",
      "url": "https://doi.org/10.1016/j.apenergy.2026.128421",
      "reader": "https://ideas.repec.org/a/eee/appene/v423y2026ics0306261926010755.html",
      "quote": "The price elasticity matrix is then used to revise the forecasting results to account for the impact of electricity prices on load.",
      "translation": "随后使用价格弹性矩阵修正预测结果，以考虑电价对负荷的影响。",
      "reading": "该文先预测负荷，再用价格弹性矩阵调整结果。价格被明确放进了充电负荷预测的链路。",
      "sourceFlow": [
        "历史负荷与气象",
        "多步预测",
        "价格弹性修正"
      ],
      "oursTitle": "把价格用在“找什么历史”这一步",
      "ours": "目标电价不仅进入预测器，还用于寻找同档位、相近入段位置的历史负荷。",
      "oursFlow": [
        "目标电价工况",
        "寻找可比历史",
        "与近期走势融合"
      ],
      "why": "就像估计餐厅明天午餐有多忙：如果明天改了优惠时段，只翻昨天午餐的记录可能不够，还要看看过去相似优惠下的情况。",
      "difference": "价格弹性矩阵是该文的方法。本研究没有采用这个矩阵；两者是价格如何进入预测链路的对照。",
      "location": "研究动机 / 电价变化与历史可比性",
      "sectionId": "question",
      "level": "摘要"
    },
    "timexer": {
      "short": "TimeXer",
      "year": "2024",
      "venue": "NeurIPS",
      "relation": "采用预测骨干",
      "title": "TimeXer: Empowering Transformers for Time Series Forecasting with Exogenous Variables",
      "authors": "Wang et al.",
      "section": "§3 · Endogenous Embedding · 第4页",
      "url": "https://arxiv.org/html/2402.19072#S3.SS0.SSS0.Px3",
      "reader": "https://arxiv.org/html/2402.19072#S3.SS0.SSS0.Px3",
      "quote": "the endogenous series is split into non-overlapping patches, and each patch is projected to a temporal token.",
      "translation": "将目标序列切成互不重叠的片段，再把每个片段映射成一个时间表示单元。",
      "reading": "TimeXer先按片段理解目标曲线，再通过目标全局表示连接外生变量的信息。§3分别说明了这两类计算。",
      "sourceFlow": [
        "目标序列分片",
        "片段间联系",
        "接入外生信息"
      ],
      "oursTitle": "先让模型看懂“最近一周发生了什么”",
      "ours": "近期168小时负荷由TimeXer编码；后面另接按目标时刻组织的历史参照。",
      "oursFlow": [
        "最近一周",
        "TimeXer近期表示",
        "接入两类历史参照"
      ],
      "why": "只看过去几个中午，会漏掉“这几天整个站突然忙起来了”。近期曲线保留了这种连续变化。",
      "difference": "采用TimeXer作为已有骨干；时钟与电价双坐标历史，以及后续融合，是本研究另接的部分。",
      "location": "方法 / 近期曲线编码",
      "sectionId": "method",
      "locator": "S3.SS0.SSS0.Px3.p1.2",
      "level": "方法原文",
      "pageLabel": "原论文第4页 · Endogenous Embedding",
      "license": "Wang et al., NeurIPS 2024 · CC BY-NC-ND 4.0"
    },
    "lstnet": {
      "short": "LSTNet",
      "year": "2018",
      "venue": "SIGIR",
      "relation": "周期参照的依据",
      "title": "Modeling Long- and Short-Term Temporal Patterns with Deep Neural Networks",
      "authors": "Lai, Chang, Yang & Liu",
      "section": "§3.4 · Recurrent-skip Component",
      "url": "https://arxiv.org/html/1703.07015v3#S3.SS4",
      "reader": "https://arxiv.org/html/1703.07015v3#S3.SS4",
      "quote": "leverage the records at t o’clock in historical days, besides the most recent records.",
      "translation": "除了最近的记录，也利用过去各天同一时刻的记录。",
      "reading": "LSTNet用跳跃循环连接，把相邻周期的同一位置连起来；再结合近期时序路径。",
      "sourceFlow": [
        "近期时序",
        "跨周期跳跃连接",
        "联合预测"
      ],
      "oursTitle": "把同小时的实际记录，直接交给未来这一小时",
      "ours": "预测明天12点，就取过去几天12点，以及过去几周同星期12点的负荷，作为目标相关输入。",
      "oursFlow": [
        "未来目标小时",
        "同小时历史值",
        "逐目标融合"
      ],
      "why": "午餐高峰和晚餐高峰不一样。预测午餐时，前几天的午餐通常比随便一个小时更有参考意义。",
      "difference": "借鉴近期与周期信息互补的思路；当前没有使用LSTNet的跳跃循环网络。",
      "location": "方法 / 时钟坐标历史",
      "sectionId": "retrieval",
      "locator": "S3.SS4.p1.1",
      "level": "方法原文",
      "pdfUrl": "https://arxiv.org/pdf/1703.07015",
      "pdfPage": 4,
      "pdfLabel": "§3.4 · Recurrent-skip"
    },
    "tft": {
      "short": "TFT",
      "year": "2021",
      "venue": "International Journal of Forecasting",
      "relation": "输入角色的依据",
      "title": "Temporal Fusion Transformers for interpretable multi-horizon time series forecasting",
      "authors": "Lim, Arik, Loeff & Pfister",
      "section": "Figure 1 / §3 · Multi-horizon Forecasting",
      "url": "https://arxiv.org/html/1912.09363v3#S1.F1",
      "reader": "https://arxiv.org/html/1912.09363v3#S1.F1",
      "quote": "Illustration of multi-horizon forecasting with static covariates, past-observed and apriori-known future time-dependent inputs.",
      "translation": "多步预测示意：输入包括静态特征、过去已观测信息，以及可提前知道的未来时变信息。",
      "reading": "TFT区分只能事后观测的变量和可以提前知道的变量。未来日历、已经公布的未来价格，属于后者。",
      "sourceFlow": [
        "过去才能观测",
        "未来预先已知",
        "按输入角色融合"
      ],
      "oursTitle": "把“明天已知的条件”提前告诉模型",
      "ours": "历史负荷只能取起报前的记录；目标日期、钟点与可提前获得的价表，用来描述未来这一小时。",
      "oursFlow": [
        "历史负荷",
        "目标日历与价格",
        "未来24步预测"
      ],
      "why": "明天会来多少辆车还不知道，但明天几点便宜可能已经公布。已知的条件可以先用，不必一起猜。",
      "difference": "这里对应输入角色的划分；当前模型没有采用TFT的完整网络或变量选择层。",
      "location": "任务定义 / 过去与未来已知信息",
      "sectionId": "method",
      "locator": "Figure 1; S3.p1.1",
      "level": "图注与方法",
      "pdfUrl": "https://arxiv.org/pdf/1912.09363",
      "pdfPage": 2,
      "pdfLabel": "Figure 1 · 未来已知输入"
    },
    "xmatch": {
      "short": "XMatch",
      "year": "2026",
      "venue": "arXiv 预印本",
      "relation": "相近检索思路",
      "title": "XMatch: Enhancing Covariate-Aware Time Series Forecasting through Tree-Structured Exogenous Matching",
      "authors": "Zhang, Cheng, Qiu, Shu, Yang & Guo",
      "section": "§3.2 · Stage I: Association Discovery · 第4页",
      "url": "https://arxiv.org/html/2609.34939#S3.SS2",
      "reader": "https://arxiv.org/html/2609.34939#S3.SS2",
      "quote": "extract aligned local patterns from the training set",
      "translation": "从训练集中提取对齐的局部模式。",
      "reading": "XMatch把外部条件与目标序列的历史关系整理成原型树，再用外部模式进行匹配。",
      "sourceFlow": [
        "外生条件模式",
        "匹配历史原型树",
        "补充预测表示"
      ],
      "oursTitle": "把“相似条件”具体化为电价档位与入段位置",
      "ours": "在起报前的历史中，先找同档位记录，再优先选进入该时段后位置接近的小时。",
      "oursFlow": [
        "目标档位与入段位置",
        "检索历史小时",
        "形成电价参照"
      ],
      "why": "同样是“刚开始打折”，人们可能正在集中到来；打折已经持续了几个小时，情况又不同。",
      "difference": "这是相近思路对照。当前使用明确的电价检索规则，没有采用XMatch的原型树、学习式匹配权重。",
      "location": "方法 / 电价坐标历史",
      "sectionId": "retrieval",
      "locator": "S3.SS2.p1.1",
      "level": "方法原文",
      "pageLabel": "原论文第4页 · §3.2",
      "license": "Zhang et al., 2026 · CC BY 4.0"
    },
    "sparse": {
      "short": "SparseTSF",
      "year": "2024",
      "venue": "ICML",
      "relation": "周期方法对照",
      "title": "SparseTSF: Modeling Long-term Time Series Forecasting with 1k Parameters",
      "authors": "Lin, Lin, Wu, Chen & Yang",
      "section": "§3.2 · Cross-Period Sparse Forecasting",
      "url": "https://proceedings.mlr.press/v235/lin24n.html",
      "reader": "https://proceedings.mlr.press/v235/lin24n/lin24n.pdf#page=3",
      "quote": "A model with shared parameters is then applied to these subsequences for prediction.",
      "translation": "随后用一个参数共享的模型，对这些子序列进行预测。",
      "reading": "SparseTSF把同周期相位的历史排成子序列，共享一个较小的预测映射，再还原时间顺序。",
      "sourceFlow": [
        "按周期重排",
        "共享小映射",
        "还原完整预测"
      ],
      "oursTitle": "同小时记录作为参照，近期曲线路径仍保留",
      "ours": "本研究显式提供相关小时的原始负荷，并与近期表示融合。电价坐标还允许参考不同钟点的记录。",
      "oursFlow": [
        "近期曲线路径",
        "目标相关历史参照",
        "融合输出"
      ],
      "why": "把每天中午排在一起，会更容易看出规律。本研究在这张“同钟点清单”旁边，再放一张“同工况清单”。",
      "difference": "两者都利用周期结构，计算方式不同。当前主模型没有采用SparseTSF的跨周期共享预测映射。",
      "location": "相关方法 / 周期组织与双坐标参照",
      "sectionId": "ideas",
      "locator": "Section 3.2",
      "level": "方法原文",
      "pageLabel": "原论文第3页 · 左栏3.2节",
      "license": "Lin et al., ICML 2024 · PMLR / CC BY 4.0 · 原页未改动"
    },
    "gna": {
      "short": "GNA",
      "year": "2026",
      "venue": "arXiv 预印本",
      "relation": "历史可用性的参照",
      "title": "GNA: Granular Neighbor Assembly for Retrieval-Augmented Multivariate Time-Series Forecasting",
      "authors": "Uhse",
      "section": "§3.1 · Problem Setup and Causal Eligibility · 第3页",
      "url": "https://arxiv.org/html/2609.36281#S3.SS1",
      "reader": "https://arxiv.org/html/2609.36281#S3.SS1",
      "quote": "a training query retrieves only earlier training windows",
      "translation": "训练时的查询只检索更早的训练窗口。",
      "reading": "GNA只检索后续结果已经完整观测到的历史窗口，并对上下文重叠另作限制。",
      "sourceFlow": [
        "预测起点",
        "筛选已完整观测的记录",
        "再检索"
      ],
      "oursTitle": "看记录当时是否已知，再让它进入历史",
      "ours": "订单历史按每次起报时已经结束、已结算的记录重建。时间标签在过去，并不自动代表当时已知道完整电量。",
      "oursFlow": [
        "起报时刻",
        "订单已结束且结算",
        "重建可用历史"
      ],
      "why": "凌晨还没结束的一次充电，最终会充多少度还不知道。不能把后来才知道的完整电量放进凌晨的预测输入。",
      "difference": "两者都要求历史信息在预测时可得；GNA的窗口不重叠规则不等于本研究的订单可用性规则。",
      "location": "任务定义 / 历史信息可用性",
      "sectionId": "method",
      "locator": "S3.SS1.p1.2",
      "level": "方法原文",
      "pageLabel": "原论文第3页 · §3.1",
      "license": "Uhse, 2026 · CC BY 4.0"
    },
    "amara": {
      "short": "Amara-Ouali 等",
      "year": "2025",
      "venue": "World Electric Vehicle Journal",
      "relation": "同星期历史参照",
      "title": "Quantifying the Uncertainty of Electric Vehicle Charging with Probabilistic Load Forecasting",
      "authors": "Y. Amara-Ouali, B. Hamrouche, G. Principato & Y. Goude",
      "section": "§3.2 · Direct Approach · 第5页末段",
      "url": "https://doi.org/10.3390/wevj16020088",
      "reader": "https://www.mdpi.com/2032-6653/16/2/88",
      "quote": "uses the last 9 observations of the same weekday and time of day",
      "translation": "使用过去9个同星期、同一时刻的观测。",
      "reading": "第3.2节介绍直接概率预测，并在末段加入一个持续性基线：取过去9个同星期、同时刻的观测，计算各水平的经验分位数。",
      "sourceFlow": [
        "过去9个同星期、同时刻",
        "经验分位数",
        "概率预测"
      ],
      "ours": "保留同星期、同小时的逐条负荷，再和近期信息一起输入模型。",
      "why": "一周中不同日子的出行节奏可能不同；同星期记录可以提供更合适的作息参照。",
      "difference": "原文用9次观测直接计算经验分位数。本研究将同星期的原始记录作为神经网络输入，保留各条记录及其价格条件。",
      "level": "方法原文",
      "pageLabel": "原论文第5页 · §3.2末段",
      "license": "Amara-Ouali et al., 2025 · CC BY 4.0 · 原页未改动",
      "locator": "PDF page 5, Section 3.2"
    }
  },
  "methods": [
    {
      "id": "recent",
      "number": "01",
      "name": "TimeXer",
      "nav": "TimeXer",
      "role": "读取最近一周的连续走势",
      "group": "foundation",
      "badge": "采用已有模型",
      "primary": "timexer",
      "paperLabel": "TimeXer",
      "sectionLabel": "§3 · 序列分片与外生信息交互",
      "takeaway": "只列同钟点记录，会漏掉整周的连续变化。",
      "why": "本研究需要一起读负荷走势与日历、电价。TimeXer能连接目标序列和外部变量，因此用它提供近期走势，再与两类历史参照结合。",
      "how": "最近[[recent|168小时]]按[[patch|12小时分片]]编码，仍输出[[horizon|24个逐小时值]]；再接入各目标小时的历史参照。",
      "flow": [
        "最近一周",
        "分片编码",
        "近期走势"
      ],
      "detail": [
        "输入包含此前一周的负荷、日历和价格。168个小时负荷按顺序分成14片，每片12个值经学习映射成为64维表示，并非取12小时均值。",
        "片内各小时对应不同输入位置；片段加上位置编码，再学习片间联系。输出层一次生成24个逐小时值，分片长度不决定输出间隔。",
        "目标日历、同钟点历史和电价历史随后进入本文增加的模块。"
      ],
      "example": "前几天各个时段都比以前更忙，模型可以从一整周的曲线中读到这种整体变化。",
      "refs": [
        {
          "id": "timexer",
          "note": "采用TimeXer的分片编码与内外生信息交互作为预测骨干，另接目标小时对应的历史参照和融合层。"
        }
      ]
    },
    {
      "id": "daily",
      "number": "02",
      "name": "过去几天同小时",
      "nav": "过去几天同小时",
      "role": "保留每天重复的充电节奏",
      "group": "foundation",
      "badge": "借鉴周期思路",
      "primary": "lstnet",
      "paperLabel": "LSTNet",
      "sectionLabel": "§3.4 · Recurrent-skip",
      "takeaway": "近期走势之外，还要直接参照目标钟点。",
      "why": "连续编码没有单独列出“过去各天这个点”。借鉴LSTNet连接同周期位置的思路，为每个目标小时补一份近7天记录，保留每天重复的节奏。",
      "how": "对每个目标小时，取前[[daily|1–7天]]相同钟点的7条记录，连同当时价格、与目标价格的差值一起输入。",
      "flow": [
        "目标12:00",
        "前1–7天12:00",
        "7条记录"
      ],
      "detail": [
        "以目标小时为准逐条寻找：预测12:00，就取过去各天的12:00。",
        "每条记录保留负荷、是否有观测、当时总价、与目标总价的差值及是否同档位。",
        "这些记录与最近一周的TimeXer表示一起组成时钟路径。"
      ],
      "example": "连续曲线告诉模型“最近怎样变化”，同小时清单直接告诉模型“以前这个点通常怎样”。",
      "refs": [
        {
          "id": "lstnet",
          "note": "借鉴“近期变化 + 周期同相位”互补的思路。原文用跳跃循环连接，本研究改为向每个目标小时提供明确的历史记录。"
        },
        {
          "id": "sparse",
          "note": "SparseTSF将同周期位置排成子序列并共享预测参数。本研究同样利用周期位置，但把逐条记录送入融合模块。"
        }
      ]
    },
    {
      "id": "weekly",
      "number": "03",
      "name": "过去同星期记录",
      "nav": "过去同星期记录",
      "role": "保留每周固定出现的规律",
      "group": "foundation",
      "badge": "借鉴基线的历史选择",
      "primary": "amara",
      "paperLabel": "Amara-Ouali 等",
      "sectionLabel": "§3.2 · 同星期、同时刻的9次观测",
      "takeaway": "近7天里，只有一次同星期参照。",
      "why": "工作日与周末可能有不同需求。借鉴原文同星期、同时刻选历史的基线，补入更早的同星期记录，让模型参考多周作息。",
      "how": "再取前[[weekly|2–12周]]同星期、同小时的11条记录；与前7天合并，共[[history|18个历史位置]]。",
      "flow": [
        "目标周二12:00",
        "过去周二12:00",
        "补充周规律"
      ],
      "detail": [
        "前7天已经包含上一周的同星期，因此这一组从前2周开始，取到前12周。",
        "对应14、21、28、…、84天前，共新增11个位置；与前1–7天合起来是18个位置。",
        "每条记录单独保留负荷与价格条件，由后续网络学习怎样使用。"
      ],
      "example": "原论文把9次观测概括成分位数；这里把每次记录都摆给模型，让它结合最近走势和目标价格判断。",
      "refs": [
        {
          "id": "amara",
          "note": "借鉴同星期、同时刻的历史选择方式。原文用9次观测计算经验分位数；这里保留原始记录，并采用前1–12周的周参照，其中前1周已包含在近7天里。"
        }
      ]
    },
    {
      "id": "known",
      "number": "04",
      "name": "目标日历与电价",
      "nav": "目标日历与电价",
      "role": "给预测补充已经知道的条件",
      "group": "foundation",
      "badge": "借鉴输入划分",
      "primary": "tft",
      "paperLabel": "Temporal Fusion Transformer",
      "sectionLabel": "Figure 1 / §3 · 未来已知输入",
      "takeaway": "调价后，过去的价格不能代表目标价格。",
      "why": "本研究要把目标日历、价表与已发生的负荷分开。借鉴TFT的输入划分，给每个目标小时接入未来已知条件，用于预测和选历史。",
      "how": "输入目标星期、小时、电费、服务费、[[tiers|价档]]和[[spread|日内价差]]；区分[[origin|起报前历史]]与[[known|未来已知条件]]。",
      "flow": [
        "过去的负荷",
        "目标日历与价格",
        "描述预测条件"
      ],
      "detail": [
        "日历描述目标星期与小时；价格描述电费、服务费、总价、谷平峰尖档位和一天内的相对价差。",
        "目标条件加入预测表示，也决定去哪些历史时段寻找价格参照。",
        "历史负荷按起报时已结束且已结算的订单重建；未来价表以起报前已公布为使用前提。"
      ],
      "example": "新价表把中午改为低谷。模型既接收“12:00”，也接收“这个小时现在是低谷”。",
      "refs": [
        {
          "id": "tft",
          "note": "借鉴历史观测与未来已知输入的角色划分，具体预测骨干使用TimeXer。"
        },
        {
          "id": "price",
          "note": "该充电预测论文在输出后用价格弹性矩阵修正结果。本研究把价格放到输入与历史检索中，形成另一种接入方式。"
        },
        {
          "id": "gna",
          "note": "参考历史信息在预测时已经可得的原则；本研究具体落实为订单结束与结算时刻均不晚于起报时刻。"
        }
      ]
    },
    {
      "id": "retrieval",
      "number": "05",
      "name": "按电价工况找历史",
      "nav": "电价工况检索",
      "role": "为调价后的时段补充参照",
      "group": "design",
      "badge": "本文检索设计",
      "primary": "xmatch",
      "paperLabel": "XMatch",
      "sectionLabel": "§3.2 · 根据外部条件匹配历史",
      "takeaway": "价表变了，同钟点可能已不是同工况。",
      "why": "只找旧中午会遗漏旧低谷。借鉴XMatch按外部条件匹配的思路，用价档与入段位置选择历史，给新时段补一份价格参照。",
      "how": "先找同[[tiers|价档]]，再选[[offset|入段位置]]最接近的记录，同等条件下优先较近日期；最多[[retrieval|7条]]。",
      "flow": [
        "目标12:00 · 谷段开始",
        "旧23:00 · 谷段开始"
      ],
      "detail": [
        "先查过去7天的同档位记录，不足7条时将范围扩展到84天。",
        "按入段位置的距离排序，再按记录的新近程度排序，选最多7条；没有同档位时从近7天按相近档位回退。",
        "选出的负荷与历史总价、目标价差、档位关系和位置距离一起形成电价历史输入。"
      ],
      "example": "假设新低谷从12:00开始、旧低谷从23:00开始：新12点可对应旧23点，新13点可对应旧次日0点。",
      "refs": [
        {
          "id": "xmatch",
          "note": "XMatch提供按外部条件匹配历史模式的相近思路。本研究将条件具体化为价档与入段位置，用明确规则选择历史小时；原文采用原型树。"
        }
      ]
    },
    {
      "id": "tariff",
      "number": "06",
      "name": "电价路径与负荷起点",
      "nav": "电价路径与负荷起点",
      "role": "把相近工况变成预测依据",
      "group": "design",
      "badge": "本文路径设计",
      "ownContext": "承接第05行的电价历史，构造独立参照路径。",
      "takeaway": "找到旧低谷后，还要把它变成预测依据。",
      "why": "本文另建电价路径，以所选负荷均值起步，并去掉显式钟点输入，减少对旧时刻的依赖；作息由时钟路径补充。",
      "task": {
        "target": "为目标小时构造电价侧负荷参照",
        "horizon": "服务未来24小时；本模块不单独预测",
        "inputs": "最多7条同工况记录、目标星期与价格"
      },
      "how": "取已选负荷的均值作为[[anchor|负荷起点]]；该路径的[[query|目标表示]]保留星期与价格，去掉显式小时和预测步编号。",
      "flow": [
        "同工况记录",
        "平均负荷作起点",
        "结合目标条件"
      ],
      "detail": [
        "已选历史负荷按可观测记录取均值，得到电价路径的基础项。",
        "电价历史经线性映射变成内部表示，保留每条记录的负荷与价格关系。",
        "电价路径的目标表示接收星期和价格条件；显式小时与预测步身份留在时钟路径，减少对旧钟点对应关系的依赖。"
      ],
      "example": "新中午第一次成为低谷，电价路径可以从过去低谷的平均负荷起步；中午的作息信息仍由时钟路径提供。",
      "refs": [],
      "diagram": [
        "检索到的同工况负荷",
        "可观测记录的均值 → 基础项",
        "历史记录 + 目标星期与价格 → 内部表示"
      ],
      "designNote": "这条路径承接电价检索结果。负荷起点和内部表示会一起进入下一行的融合步骤。"
    },
    {
      "id": "fusion",
      "number": "07",
      "name": "双路径固定融合",
      "nav": "双路径固定融合",
      "role": "合并作息与电价两种参照",
      "group": "design",
      "badge": "本文组合方式",
      "ownContext": "将TimeXer、周期历史和电价路径组合为当前方法。",
      "takeaway": "目标小时同时有作息与价格两种条件。",
      "why": "单用旧中午或旧低谷都只提供一类参照，因此合并两路。当前固定各取一半，再学习修正；0.5是组合设置，不代表两种因素各贡献一半。",
      "task": {
        "target": "站点充电负荷（小时级订单电量分配值）",
        "horizon": "每天00:00起报，预测接下来的24个小时区间",
        "inputs": "时钟路径与电价路径的基础负荷、内部表示"
      },
      "how": "基础项和内部表示按[[fusion|0.5 / 0.5]]融合，再由输出层学习修正，生成[[horizon|24个逐小时预测]]。",
      "flow": [
        "时钟参照 + 电价参照",
        "固定融合",
        "学习修正 → 预测"
      ],
      "detail": [
        "时钟侧：TimeXer近期表示 + 目标日历与电价 + 18个同小时历史位置。",
        "电价侧：目标星期与价格 + 最多7条同工况历史 + 历史均值起点。",
        "两侧基础项与表示分别按固定系数融合，再输出一个可学习的修正量。当前对应Dual_NoGate。"
      ],
      "example": "可以把它看成两张参考单：一张写以前这个点怎样，一张写类似价格时段怎样。输出层结合两张单子给出预测。",
      "refs": [],
      "diagram": [
        "两侧基础项各取0.5",
        "两侧内部表示各取0.5",
        "融合表示 → 学习修正",
        "融合基础项 + 修正 → 24小时预测"
      ],
      "designNote": "0.5作用于模型内部的基础项和表示。最终输出还包含学习得到的修正。"
    }
  ],
  "terms": {
    "global": {
      "title": "全局单元",
      "plain": "代表整条目标曲线的一个可学习信息单元，负责与外部变量交换信息。",
      "example": "可以把各个片段看成小组成员，全局单元像联络员：先听取外部条件，再把相关信息带回组内。",
      "detail": "TimeXer中，目标曲线按片段表示，外部变量按变量表示；全局单元连接这两种表示。"
    },
    "quantile": {
      "title": "分位数",
      "plain": "把一组数从小到大排列，查看不同位置的值。",
      "example": "中位数在中间；90%分位数在靠近高值的一端。用几个分位数，可以描述负荷可能偏低、居中或偏高的水平。",
      "detail": "Amara文中的历史基线直接从同星期记录计算经验分位数；TFT通过模型学习各个未来时点的分位数。"
    },
    "prototype": {
      "title": "原型树",
      "plain": "把历史里反复出现的“外部条件与目标曲线的对应关系”整理成一个分层索引。",
      "example": "看到未来的外部条件后，沿着这个索引寻找过去哪些目标曲线模式与它相关。",
      "detail": "XMatch从训练数据中提取、聚类片段并建立关联，再分层匹配响应原型。本研究把匹配条件具体写成价档与入段位置规则。"
    },
    "load": {
      "title": "充电负荷",
      "plain": "这一时刻，车辆充电合起来需要多大的电功率。",
      "example": "可以把功率想成水流的快慢，把电量想成累计接了多少水。功率常用kW表示，电量常用kWh表示。",
      "detail": "这项研究关心一天中各小时的负荷变化。小时平均功率等于该小时电量除以1小时。"
    },
    "recent": {
      "title": "168小时",
      "plain": "最近一周连续的小时记录：7天 × 24小时。",
      "example": "每天00:00起报时，读取这一刻之前完整的一周。",
      "detail": "连续窗口用来保留走势；第02、03行另外按目标小时整理离散参照。"
    },
    "patch": {
      "title": "12小时分片，仍逐小时预测",
      "plain": "把连续12个小时值装成一组，交给模型学习这一组的形状，不是把它们平均成一个负荷值。",
      "example": "当前实现：168个小时值 → 14组；每组12个值映射为64维表示，加入片段位置后学习时间联系 → 输出24个逐小时值。",
      "detail": "片内每个小时有自己的输入位置，片间有位置编码，因此仍按时间顺序建模。12小时是本研究的分片设置，不是TimeXer固定的采样间隔。分片长度会影响局部变化如何被学习；输出逐小时也不保证能准确预测尖峰，12小时是否合适需单独比较。"
    },
    "daily": {
      "title": "前1–7天的同小时",
      "plain": "预测哪一个钟点，就找过去各天的同一个钟点。",
      "example": "预测周二12:00：取周一12:00、周日12:00，依次到上周二12:00。",
      "detail": "共7条。上周同星期的那条已经在这里，因此较远的周历史从前2周开始。"
    },
    "weekly": {
      "title": "前2–12周",
      "plain": "沿着同一个星期几、同一个钟点，继续往更早的周寻找。",
      "example": "预测周二12:00：取2周前、3周前，一直到12周前的周二12:00。",
      "detail": "新增11条。前1周已在近7天清单内，因此总计包含12个同星期位置。"
    },
    "history": {
      "title": "18个历史位置",
      "plain": "7个近日日记录，加11个更早的周记录。",
      "example": "距目标日1、2、3、4、5、6、7天，再加14、21、…、84天；钟点保持相同。",
      "detail": "每个位置还记录当时价格、与目标价差和可观测标记。"
    },
    "tiers": {
      "title": "谷、平、峰、尖",
      "plain": "一天中不同的价格档位。",
      "example": "通常谷段便宜、平段居中、峰段较贵、尖峰更贵。换价表后，同一钟点可能进入不同档位。",
      "detail": "模型既接收档位，也接收电费、服务费和总价等具体数值。"
    },
    "offset": {
      "title": "入段位置",
      "plain": "从这一段价格开始，到当前小时过了多久。",
      "example": "低谷从12:00开始：12点的位置是0，13点是1。旧低谷从23:00开始：23点是0，次日0点是1。",
      "detail": "连续同档位跨过午夜时继续计数。这样，不同钟点的“低谷刚开始”可以互相参照。"
    },
    "retrieval": {
      "title": "最多7条电价历史",
      "plain": "按价格工况选出的7条小时记录，可以来自不同钟点。",
      "example": "先在过去7天查同档位；不足7条时扩展到84天。先比入段位置，再看日期远近。",
      "detail": "找不到同档位时，从近7天按相近档位回退；可用记录不足时保留可观测标记。"
    },
    "spread": {
      "title": "日内价差",
      "plain": "这一小时，比当天其他时段贵多少或便宜多少。",
      "example": "同样1元/度，如果其他时段是2元，它比较便宜；如果其他时段是0.5元，它比较贵。",
      "detail": "当前输入包括相对前一小时、后一小时、当日最低价和均价的差值，以及是否处在最低价。"
    },
    "origin": {
      "title": "起报时刻",
      "plain": "生成这次预测的时刻。",
      "example": "每天00:00，一次预测当天00:00–23:00的24个小时。",
      "detail": "订单历史按此时已结束且已结算的记录重建。这次预测只使用起报时已经得到的信息。"
    },
    "known": {
      "title": "未来已知条件",
      "plain": "未来结果还不知道，但日历和已公布价表可以先知道。",
      "example": "明天是星期几能提前确定；起报前已公布的目标价表，也能作为未来输入。",
      "detail": "目标小时的真实负荷属于要预测的结果。日历和价表负责描述预测条件。"
    },
    "anchor": {
      "title": "负荷起点（锚点）",
      "plain": "先用相近工况的平均负荷，给出一个初步参考。",
      "example": "如果可用记录的负荷是20、30、40，平均30就作为这条路径的负荷起点。",
      "detail": "它随后与时钟路径的基础项融合，输出层还会学习修正。"
    },
    "query": {
      "title": "电价路径的目标表示",
      "plain": "用目标小时已经知道的条件，描述这次要预测的工况。",
      "example": "描述“周二、低谷、具体电价与服务费”，帮助模型理解检索来的负荷适合怎样使用。",
      "detail": "当前电价路径去掉显式小时与预测步编号；另一条时钟路径继续保留时间身份。"
    },
    "fusion": {
      "title": "固定0.5 / 0.5融合",
      "plain": "让时钟侧和电价侧以固定比例，分别参与基础项与内部表示的融合。",
      "example": "基础项 = 0.5 × 时钟基础预测 + 0.5 × 电价负荷起点。融合后的表示再交给输出层。",
      "detail": "最终预测 = 融合基础项 + 学习修正。0.5是内部混合比例的设置，不代表作息与价格对充电行为的影响相等。"
    },
    "horizon": {
      "title": "未来24小时",
      "plain": "一次给出一整天的24个预测值，每小时一个。",
      "example": "不是只猜明天总共用了多少电，还要知道用电可能集中在哪些小时。",
      "detail": "24小时是当前任务设置。方法对一天中的每个目标小时分别组织参照，预测过程中不读入当天新发生的真实负荷。"
    }
  }
};
window.PAPER_PROFILES = {
  "timexer": {
    "type": "conference",
    "checkedAt": "2026-12-21",
    "metric": null,
    "target": {
      "summary": "电价、用电、气象与交通序列",
      "rows": [
        [
          "短期电价",
          "NP、PJM、BE、FR、DE 五个电力市场的小时电价。"
        ],
        [
          "长期序列",
          "ECL 用电量、Weather 气象变量、ETT 变压器变量、Traffic 道路占有率。"
        ],
        [
          "目标设置",
          "外生预测任务指定一个目标，其余变量提供辅助信息；另有多变量预测任务。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SS0.SSS0.Px1.p1.1",
          "label": "§4 · 数据集"
        },
        {
          "id": "A1.SS1.p1.1",
          "label": "附录A.1 · 变量定义"
        }
      ],
      "note": ""
    },
    "horizon": {
      "summary": "电价：未来24小时；长期：96–720步",
      "rows": [
        [
          "电价",
          "过去168小时 → 未来24小时，每小时一个预测值。"
        ],
        [
          "长期任务",
          "过去96步 → 未来96 / 192 / 336 / 720步。"
        ],
        [
          "步长单位",
          "ECL、Traffic、ETTh：1小时；ETTm：15分钟；Weather：10分钟。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SS0.SSS0.Px3.p1.1",
          "label": "§4 · 预测长度"
        },
        {
          "id": "A1.SS1.p1.1",
          "label": "附录A.1 · 采样间隔"
        }
      ],
      "note": "“步”指一个采样间隔，实际时长随数据集而变。"
    },
    "inputs": {
      "summary": "目标历史 + 外部辅助序列",
      "rows": [
        [
          "目标历史",
          "要预测的价格、负荷或其他目标变量的历史曲线。"
        ],
        [
          "电价任务",
          "每个市场另有两条外生序列，例如电网负荷预测、风电预测。"
        ],
        [
          "长期任务",
          "例如用六个电力负荷变量辅助预测变压器油温，或用其他气象变量辅助预测湿球温度。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SS0.SSS0.Px1.p1.1",
          "label": "§4 · 内生与外生变量"
        },
        {
          "id": "A1.SS1.p2.1",
          "label": "附录A.1 · 电价输入"
        }
      ],
      "note": ""
    },
    "baselines": {
      "summary": "iTransformer、PatchTST 等9种",
      "rows": [
        [
          "Transformer",
          "iTransformer、PatchTST、Crossformer、Autoformer。"
        ],
        [
          "卷积模型",
          "TimesNet、SCINet。"
        ],
        [
          "线性 / MLP",
          "RLinear、DLinear、TiDE。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SS0.SSS0.Px2.p1.1",
          "label": "§4 · Baselines"
        }
      ],
      "note": ""
    }
  },
  "lstnet": {
    "type": "conference",
    "checkedAt": "2026-12-21",
    "metric": null,
    "target": {
      "summary": "用电量、路况、太阳能与汇率",
      "rows": [
        [
          "Electricity",
          "321个用户的用电量。"
        ],
        [
          "Traffic",
          "道路占有率。"
        ],
        [
          "Solar-Energy",
          "137座光伏电站的太阳能发电量。"
        ],
        [
          "Exchange-Rate",
          "8个国家的日汇率。"
        ]
      ],
      "sources": [
        {
          "id": "S4.I3.i1.p1.1",
          "label": "§4 · 数据集"
        },
        {
          "id": "S4.I3.i2.p1.1",
          "label": "Solar-Energy"
        },
        {
          "id": "S4.I3.i3.p1.1",
          "label": "Electricity"
        },
        {
          "id": "S4.I3.i4.p1.1",
          "label": "Exchange-Rate"
        }
      ],
      "note": ""
    },
    "horizon": {
      "summary": "提前3 / 6 / 12 / 24步，预测一个时点",
      "rows": [
        [
          "电力 / 交通",
          "提前3、6、12、24小时。"
        ],
        [
          "太阳能",
          "提前30、60、120、240分钟。"
        ],
        [
          "汇率",
          "提前3、6、12、24天。"
        ],
        [
          "预测方式",
          "在时刻T，用已观测历史预测T+h处的值；下一次起报再纳入新观测。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SS5.p1.1",
          "label": "§4.5 · 时间跨度"
        },
        {
          "id": "S3.SS1.p1.1",
          "label": "§3.1 · 单时点预测定义"
        }
      ],
      "note": ""
    },
    "inputs": {
      "summary": "同一数据集的多条历史序列",
      "rows": [
        [
          "输入内容",
          "多个用户、传感器、电站或汇率的历史观测组成一个多变量窗口。"
        ],
        [
          "窗口长度",
          "在验证集上，从1、2、4、8、16、32、64、128、256、512步中选择。"
        ],
        [
          "周期设置",
          "电力、交通的跳跃间隔设为24步，让模型连接相隔一天的位置。"
        ]
      ],
      "sources": [
        {
          "id": "S3.SS1.p1.1",
          "label": "§3.1 · 输入矩阵"
        },
        {
          "id": "S4.SS4.p1.1",
          "label": "§4.4 · 窗口与周期"
        }
      ],
      "note": ""
    },
    "baselines": {
      "summary": "AR、TRMF、RNN-GRU 等7种",
      "rows": [
        [
          "线性方法",
          "AR、LRidge、LSVR。"
        ],
        [
          "其他方法",
          "TRMF、GP、VAR-MLP、RNN-GRU。"
        ],
        [
          "自身变体",
          "LSTNet-skip 与 LSTNet-Attn。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SS1",
          "label": "§4.1 · 对比模型"
        },
        {
          "id": "S4.T2",
          "label": "表2 · 方法列表"
        }
      ],
      "note": ""
    }
  },
  "tft": {
    "type": "journal",
    "checkedAt": "2026-12-21",
    "metric": {
      "value": "5.7",
      "year": 2025,
      "releaseYear": 2026,
      "source": "https://www.sciencedirect.com/journal/international-journal-of-forecasting/about/insights",
      "sourceLabel": "Elsevier · Journal Insights"
    },
    "target": {
      "summary": "用电、路况、商品销量与波动率",
      "rows": [
        [
          "Electricity",
          "370个用户的小时用电量。"
        ],
        [
          "Traffic",
          "440条高速公路的小时占有率。"
        ],
        [
          "Retail",
          "Favorita 零售商品的日销量，取对数后预测。"
        ],
        [
          "Volatility",
          "31个股票指数的日已实现波动率。"
        ]
      ],
      "sources": [
        {
          "id": "S6.SS1",
          "label": "§6.1 · 四类预测任务"
        }
      ],
      "note": ""
    },
    "horizon": {
      "summary": "电力/交通24小时；零售30天",
      "rows": [
        [
          "电力 / 交通",
          "过去168小时 → 未来24小时。"
        ],
        [
          "零售",
          "过去90天 → 未来30天。"
        ],
        [
          "波动率",
          "过去252个交易日 → 未来5个交易日。"
        ]
      ],
      "sources": [
        {
          "id": "S6.I1.i1.p1.1",
          "label": "§6.1 · Electricity"
        },
        {
          "id": "S6.I1.i3.p1.1",
          "label": "§6.1 · Retail"
        },
        {
          "id": "S6.I1.i4.p1.1",
          "label": "§6.1 · Volatility"
        }
      ],
      "note": "一次输出多个未来时点，并为每个时点预测不同分位数。"
    },
    "inputs": {
      "summary": "历史观测 + 未来已知信息 + 静态属性",
      "rows": [
        [
          "历史观测",
          "过去的目标值及其他当时已观测的变量。"
        ],
        [
          "未来已知信息",
          "预测时就知道的未来变量，例如日历信息。"
        ],
        [
          "静态属性",
          "不随时间变化的信息，例如商品、门店元数据。"
        ],
        [
          "不同任务",
          "零售包含三类丰富输入；电力和交通使用目标历史与已知输入。"
        ]
      ],
      "sources": [
        {
          "id": "S3",
          "label": "§3 · 三类输入"
        },
        {
          "id": "S6.SS1.p1.1",
          "label": "§6.1 · 各数据集使用的输入"
        }
      ],
      "note": ""
    },
    "baselines": {
      "summary": "DeepAR、MQRNN、Seq2Seq 等",
      "rows": [
        [
          "直接多步模型",
          "Seq2Seq、MQRNN。"
        ],
        [
          "逐步预测模型",
          "DeepAR、DSSM、ConvTrans。"
        ],
        [
          "电力 / 交通另比较",
          "ARIMA、ETS、TRMF。"
        ],
        [
          "零售 / 波动率",
          "主要比较 DeepAR、ConvTrans、Seq2Seq、MQRNN。"
        ]
      ],
      "sources": [
        {
          "id": "S6.SS4",
          "label": "§6.4 · Performance Evaluation"
        }
      ],
      "note": ""
    }
  },
  "amara": {
    "type": "journal",
    "checkedAt": "2026-12-21",
    "metric": {
      "value": "3.3",
      "year": 2025,
      "releaseYear": 2026,
      "source": "https://www.mdpi.com/journal/wevj/history",
      "sourceLabel": "MDPI · 期刊历史与历年指标"
    },
    "target": {
      "summary": "充电站总负荷的分位数与区间",
      "rows": [
        [
          "预测对象",
          "Palo Alto 公共充电站汇总后的负荷曲线，研究2019年数据。"
        ],
        [
          "曲线构建",
          "由到达时刻、充电时长、充电量还原每次充电，再相加；每15分钟取一个值。"
        ],
        [
          "预测输出",
          "0.1至0.9的九个分位数，以及目标覆盖率80%的预测区间。"
        ]
      ],
      "sources": [
        {
          "id": "amara-p4-b38",
          "label": "§3.1 · 负荷与预测输出"
        },
        {
          "id": "amara-p7-b9",
          "label": "§4.1 · Palo Alto 数据"
        }
      ],
      "note": ""
    },
    "horizon": {
      "summary": "数天至数周 / 日前 / 实时校准",
      "rows": [
        [
          "中期 · 直接预测",
          "面向数天至数周，用 GAM、GAMLSS、QGAM 直接描述负荷。"
        ],
        [
          "日前 · 自下而上",
          "用 SARIMA + GMM 预测下一日的充电次数和会话，再还原负荷。"
        ],
        [
          "实时 · 区间校准",
          "用新观测到的误差在线调整预测区间。"
        ],
        [
          "文中评估设置",
          "每两周重新拟合模型；正文未把全部方法设为相同的预测跨度。"
        ]
      ],
      "sources": [
        {
          "id": "amara-p2-b2",
          "label": "引言 · 三类时间尺度"
        },
        {
          "id": "amara-p2-b4",
          "label": "表1 · 时间尺度与方法"
        },
        {
          "id": "amara-p7-b9",
          "label": "§4.1 · 重新拟合设置"
        }
      ],
      "note": "15分钟是负荷采样间隔；每两周重训是模型更新周期。"
    },
    "inputs": {
      "summary": "历史充电 + 日历；直接法另用气象",
      "rows": [
        [
          "直接法",
          "历史汇总负荷；温度、风速、相对湿度；时刻、星期、季节。"
        ],
        [
          "自下而上",
          "历史每日会话数、到达时刻、充电时长、充电量；按星期拟合会话分布。"
        ],
        [
          "在线校准",
          "原预测及随后观测到的真实负荷，用预测误差更新区间。"
        ],
        [
          "同星期基线",
          "最近9个“同星期、同时刻”的负荷值，直接求经验分位数。"
        ]
      ],
      "sources": [
        {
          "id": "amara-p5-b7-context",
          "label": "§3.2 · 气象与日历"
        },
        {
          "id": "amara-p5-b7",
          "label": "§3.2 · 9条同星期记录"
        },
        {
          "id": "amara-p6-b1",
          "label": "§3.3 · 会话输入"
        }
      ],
      "note": ""
    },
    "baselines": {
      "summary": "同星期基线、QGAM、GAMLSS等",
      "rows": [
        [
          "分位数比较",
          "Persistence（同星期记录）、GAMLSS、QGAM、SARIMA + GMM。"
        ],
        [
          "区间比较",
          "比较原分位数区间与经过共形预测校准的区间。"
        ],
        [
          "理解比较关系",
          "先比较哪种方法画出的负荷范围更准，再看在线校准能否让范围覆盖实际负荷。"
        ]
      ],
      "sources": [
        {
          "id": "amara-p10-b4",
          "label": "表2 · 分位数模型"
        },
        {
          "id": "amara-p10-b8",
          "label": "表3 · 分位数模型"
        },
        {
          "id": "amara-p11-b9",
          "label": "§4.3 · 区间比较"
        }
      ],
      "note": ""
    }
  },
  "sparse": {
    "type": "conference",
    "checkedAt": "2026-12-21",
    "metric": null,
    "target": {
      "summary": "变压器、用电量与道路占有率",
      "rows": [
        [
          "主实验",
          "ETTh1、ETTh2、Electricity、Traffic：四个有日周期的小时级数据集。"
        ],
        [
          "多变量预测",
          "预测各个通道，例如不同用户的用电量、不同传感器的路况。"
        ],
        [
          "附录扩展",
          "ETTm1、ETTm2、Weather：采样更密、日周期包含更多采样点。"
        ]
      ],
      "sources": [
        {
          "id": "sparse-p5-b26",
          "label": "§4.1 · 数据集"
        },
        {
          "id": "sparse-p5-b29",
          "label": "表1 · 数据频率"
        },
        {
          "id": "sparse-p13-b41",
          "label": "附录C · 扩展数据"
        }
      ],
      "note": ""
    },
    "horizon": {
      "summary": "主实验：未来96 / 192 / 336 / 720小时",
      "rows": [
        [
          "历史窗口",
          "默认过去720步；主实验按小时采样，即过去30天。"
        ],
        [
          "预测范围",
          "未来96、192、336、720小时，即4、8、14、30天。"
        ],
        [
          "附录扩展",
          "同样的预测步数，ETTm 每步15分钟，Weather 每步10分钟。"
        ]
      ],
      "sources": [
        {
          "id": "sparse-p5-b32",
          "label": "§4.1 · 输入长度"
        },
        {
          "id": "sparse-p6-b1",
          "label": "表2 · 预测长度"
        },
        {
          "id": "sparse-p14-b32",
          "label": "表8 · 扩展数据频率"
        }
      ],
      "note": ""
    },
    "inputs": {
      "summary": "各通道历史序列 + 预设周期",
      "rows": [
        [
          "输入历史",
          "每条变量自己的历史曲线；多个变量共用同一套预测参数。"
        ],
        [
          "周期设置",
          "主实验的日周期为24步，将跨天的同一位置排在一起。"
        ],
        [
          "模型处理",
          "先去均值、聚合邻近信息，再跨周期抽取序列并预测。"
        ]
      ],
      "sources": [
        {
          "id": "sparse-p2-b23",
          "label": "§3 · 任务定义"
        },
        {
          "id": "sparse-p3-b6",
          "label": "§3 · 跨周期预测"
        },
        {
          "id": "sparse-p12-b3",
          "label": "附录A · 输入输出"
        }
      ],
      "note": ""
    },
    "baselines": {
      "summary": "FITS、DLinear、PatchTST 等9种",
      "rows": [
        [
          "轻量模型",
          "DLinear、FITS。"
        ],
        [
          "其他模型",
          "Informer、Autoformer、Pyraformer、FEDformer、FiLM、TimesNet、PatchTST。"
        ],
        [
          "窗口设置",
          "SparseTSF 与 FITS 使用720步；其他方法沿用各自论文的输入长度。"
        ]
      ],
      "sources": [
        {
          "id": "sparse-p5-b32",
          "label": "§4.1 · Baselines"
        },
        {
          "id": "sparse-p12-b22",
          "label": "附录B · 对比设置"
        }
      ],
      "note": ""
    }
  },
  "xmatch": {
    "type": "preprint",
    "checkedAt": "2026-12-21",
    "metric": null,
    "target": {
      "summary": "电价、火电出力、水位与风电功率",
      "rows": [
        [
          "电价",
          "NP、PJM、BE、FR、DE 五个市场。"
        ],
        [
          "能源 / 水库",
          "Energy 火电出力；Colbun、Rapel 两座水库水位。"
        ],
        [
          "风电",
          "Sdwpfh1、h2、m1、m2 四个风电数据集的有功功率。"
        ]
      ],
      "sources": [
        {
          "id": "A1.SS1.p1.1",
          "label": "附录A.1 · 12个数据集"
        }
      ],
      "note": ""
    },
    "horizon": {
      "summary": "水库10/30天；其他任务24/360步",
      "rows": [
        [
          "水库 · 短期 / 长期",
          "过去60天 → 未来10天；过去180天 → 未来30天。"
        ],
        [
          "其他任务 · 短期",
          "过去168步 → 未来24步。"
        ],
        [
          "其他任务 · 长期",
          "过去720步 → 未来360步。"
        ],
        [
          "步长单位",
          "电价、Energy、风电h系列每步1小时；风电m系列每步30分钟。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SSx1.p1.1",
          "label": "§4 · 窗口与预测长度"
        },
        {
          "id": "A1.SS1.p1.1",
          "label": "附录A.1 · 数据频率"
        }
      ],
      "note": ""
    },
    "inputs": {
      "summary": "目标历史 + 未来外生变量",
      "rows": [
        [
          "基本前提",
          "实验把预测区间的外生变量作为可用输入。"
        ],
        [
          "电价任务",
          "负荷、风电、发电量等预测值，随市场而异。"
        ],
        [
          "水库 / 风电",
          "水库用降水、支流入流；风电用6项 ERA5 气象变量。"
        ],
        [
          "匹配作用",
          "用未来外部条件挑选更相关的历史片段。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SSx1.p1.1",
          "label": "§4 · 未来外生输入假设"
        },
        {
          "id": "A1.SS1.p1.1",
          "label": "附录A.1 · 外生变量"
        }
      ],
      "note": ""
    },
    "baselines": {
      "summary": "TimeXer、TFT、TiDE 等10种",
      "rows": [
        [
          "原生外生模型",
          "DAG、KITE、GCGNet、TimeXer、TFT、TiDE。"
        ],
        [
          "通用预测模型",
          "DUET、CrossLinear、Amplifier、TimeKAN。"
        ],
        [
          "比较设置",
          "通用模型接入相同的 MLP 未来外生信息融合模块。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SSx1.p2.1",
          "label": "§4 · Baselines"
        },
        {
          "id": "A1.SS2",
          "label": "附录A.2 · 对比方法"
        }
      ],
      "note": ""
    }
  },
  "gna": {
    "type": "preprint",
    "checkedAt": "2026-12-21",
    "metric": null,
    "target": {
      "summary": "交通、电力、气象与太阳能序列",
      "rows": [
        [
          "交通",
          "PEMS03/04/07/08 与 Traffic。"
        ],
        [
          "电力",
          "ETTh1/h2、ETTm1/m2、ECL。"
        ],
        [
          "其他",
          "Weather、Solar；共12个多变量基准数据集。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SS0.SSS0.Px1.p1.1",
          "label": "§4 · 数据集"
        },
        {
          "id": "A3.T7",
          "label": "附录C · 表7"
        }
      ],
      "note": ""
    },
    "horizon": {
      "summary": "PEMS：未来1–8小时；其他96–720步",
      "rows": [
        [
          "PEMS",
          "过去96个5分钟步（8小时） → 未来12 / 24 / 48 / 96步（1 / 2 / 4 / 8小时）。"
        ],
        [
          "其他数据",
          "过去96步 → 未来96 / 192 / 336 / 720步。"
        ],
        [
          "步长单位",
          "ETTh、ECL、Traffic：1小时；ETTm：15分钟；Weather、Solar：10分钟。"
        ]
      ],
      "sources": [
        {
          "id": "A3.T7",
          "label": "附录C · 表7：时间设置"
        }
      ],
      "note": ""
    },
    "inputs": {
      "summary": "近期96步 + 可检索的完整历史片段",
      "rows": [
        [
          "当前窗口",
          "最近96步多变量观测，交给预测骨干。"
        ],
        [
          "历史样本库",
          "更早的相似窗口，以及它们后来实际发生的曲线；检索时这段后续必须已经观测完。"
        ],
        [
          "辅助信息",
          "有时间戳时使用日历匹配；PEMS、Solar 不使用日历信号。"
        ]
      ],
      "sources": [
        {
          "id": "S3",
          "label": "§3 · 检索与预测流程"
        },
        {
          "id": "S3.SS2.p1.3",
          "label": "§3.2 · 日历信息"
        },
        {
          "id": "S4.SS0.SSS0.Px2.p1.1",
          "label": "§4 · 统一96步窗口"
        }
      ],
      "note": ""
    },
    "baselines": {
      "summary": "无检索骨干、GTR、RAFT 等18种",
      "rows": [
        [
          "同骨干对照",
          "GridTST、iTransformer：比较加检索前后。"
        ],
        [
          "检索方法",
          "GTR、RAFT。"
        ],
        [
          "其他14种",
          "TQNet、Amplifier、FilterTS、S-Mamba、CycleNet、SOFTS、TimeXer、TimeMixer、PatchTST、TimesNet、Crossformer、DLinear、Ister、PAMNet。"
        ],
        [
          "输入窗口",
          "统一使用96步，部分结果取自已发表文献或第三方报告。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SS0.SSS0.Px2.p1.1",
          "label": "§4 · 比较协议"
        },
        {
          "id": "A4.T10",
          "label": "附录D · 表10：模型列表"
        }
      ],
      "note": ""
    }
  },
  "price": {
    "type": "journal",
    "checkedAt": "2026-12-21",
    "metric": {
      "value": "12.2",
      "year": 2025,
      "releaseYear": 2026,
      "source": "https://www.sciencedirect.com/journal/applied-energy/about/insights",
      "sourceLabel": "Elsevier · Journal Insights"
    },
    "target": {
      "summary": "电动汽车充电负荷",
      "rows": [
        [
          "任务",
          "在气象、电价发生变化时进行多步充电负荷预测。"
        ],
        [
          "数据",
          "中国中部某城市的真实数据，公开摘要未注明城市名。"
        ]
      ],
      "sources": [
        {
          "id": "price-abstract",
          "label": "公开摘要"
        }
      ],
      "note": ""
    },
    "horizon": {
      "summary": "多步预测；具体时长摘要未给出",
      "rows": [
        [
          "已披露",
          "采用 Seq2Seq 一次预测多个未来时点。"
        ],
        [
          "待全文核对",
          "预测步数、采样间隔、起报频率。"
        ]
      ],
      "sources": [
        {
          "id": "price-abstract",
          "label": "公开摘要"
        }
      ],
      "note": ""
    },
    "inputs": {
      "summary": "筛选后的气象因素 + 电价修正",
      "rows": [
        [
          "气象信息",
          "用近邻互信息估计与自适应选择，保留与负荷相关且冗余较低的气象因素。"
        ],
        [
          "电价信息",
          "价格弹性矩阵用于修正负荷预测结果。"
        ],
        [
          "待全文核对",
          "具体气象变量名单与历史输入窗口长度。"
        ]
      ],
      "sources": [
        {
          "id": "price-abstract",
          "label": "公开摘要"
        }
      ],
      "note": ""
    },
    "baselines": {
      "summary": "具体对比模型名称：摘要未给出",
      "rows": [
        [
          "摘要内容",
          "说明用真实城市数据验证方法，未列出对比模型。"
        ],
        [
          "本文模型",
          "Seq2Seq-TCN-LSTMA，加价格弹性矩阵修正。"
        ]
      ],
      "sources": [
        {
          "id": "price-abstract",
          "label": "公开摘要"
        }
      ],
      "note": ""
    }
  }
};
