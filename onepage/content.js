'use strict';
window.RESEARCH = {
  "papers": {
    "price": {
      "short": "价格感知充电预测",
      "year": "2026",
      "venue": "Applied Energy",
      "relation": "电价接入近邻方法",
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
      "why": "发表于能源顶刊 Applied Energy（IF 12.2），针对充电负荷受气象与电价波动影响大的痛点，证明把电价显式纳入预测链路能有效降低误差。",
      "difference": "该文在输出端用价格弹性矩阵修正预测结果；本研究则把电价提前用于输入表示和同工况历史检索。",
      "location": "研究动机 / 电价变化与历史可比性",
      "sectionId": "question",
      "level": "摘要"
    },
    "timexer": {
      "short": "TimeXer",
      "year": "2024",
      "venue": "NeurIPS",
      "relation": "主预测骨干",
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
      "why": "TimeXer 在 NeurIPS 2024 提出，在 5 个电力市场电价与 7 个主流时序基准上均取得领先效果，原生支持“目标曲线分片 + 外生变量交互”，适合直接读取充电站最近一周负荷与电价变化。",
      "difference": "直接采用 TimeXer 作为近期主干编码器，并在其后接入目标小时对应的时钟历史、电价工况历史与双路径融合层。",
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
      "relation": "日周期历史组织",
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
      "why": "LSTNet 在用电与交通基准上验证了“近期走势 + 同周期位置（每天同一钟点）”互补能显著降低误差；预测充电站中午负荷时，前几天中午的记录直接提供日作息基线。",
      "difference": "借鉴“近期 + 同钟点”互补思路，将跳跃循环连接改写为显式的近 7 天同小时记录清单，并保留每条记录当时的电价。",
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
      "relation": "输入角色划分",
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
      "why": "TFT 发表在国际预测顶刊 IJF（IF 5.7），建立了多步预测中“过去观测 / 未来已知 / 静态属性”的标准划分，并在用电与交通任务上明显优于 DeepAR、Seq2Seq 等方法。",
      "difference": "借鉴输入角色划分，把目标星期、钟点与已公布未来电价作为已知条件；预测骨干采用更轻量的 TimeXer。",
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
      "relation": "按外生条件检索",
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
      "why": "XMatch 在 12 个能源与电价外生预测基准上大幅超越 TimeXer 与 TFT，验证了“按未来外部条件检索历史对应响应模式”比仅靠特征外推更有效。",
      "difference": "将 XMatch 的通用原型树条件检索具体化为充电站的“电价档位 + 入段位置”规则，直接从旧低谷检索负荷参照。",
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
      "relation": "同相位周期对照",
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
      "why": "SparseTSF（ICML 2024）证明按日周期重排同小时观测后，不到 1k 参数即可在用电和交通基准上取得一线效果，说明显式按钟点组织历史本身具有很强的归纳偏置。",
      "difference": "同样利用跨天同小时结构，但保留近期曲线主干与每条记录的价格条件，同时旁接电价工况检索路径。",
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
      "relation": "检索因果边界",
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
      "why": "GNA 在 12 个多变量基准中 8 个取得最优 MSE，明确提出了检索增强时序预测的因果可用性规则：检索库只能包含起报时已完整观测完的历史记录。",
      "difference": "遵循起报时历史可得的原则，在充电订单场景落实为仅使用起报前已结束且已结算的订单重建历史曲线。",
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
      "relation": "周周期历史组织",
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
      "why": "该文专门研究公共充电站负荷预测，验证了“过去 9 个同星期、同时刻”的简单历史组织就能形成强基准，说明工作日与周末的周规律对充电站尤为关键。",
      "difference": "借鉴同星期、同时刻的历史筛选方式，把原文直接求经验分位数的做法改为保留前 2–12 周的原始记录与价格条件输入网络。",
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
      "sectionGroup": "backbone",
      "sectionTitle": "一、主要预测模型",
      "name": "TimeXer 主干",
      "nav": "TimeXer 主干",
      "role": "编码最近一周走势与外生变量",
      "group": "backbone",
      "badge": "主预测模型",
      "primary": "timexer",
      "paperLabel": "TimeXer",
      "sectionLabel": "§3 · 序列分片与外生信息交互",
      "takeaway": "同时读懂目标负荷的连续走势与外生变量。",
      "why": "TimeXer（NeurIPS 2024）在 5 个电力市场电价与 7 个主流时序基准上均取得领先效果；它专门面向“目标曲线 + 外生变量”任务，能同时建模近期负荷趋势与电价变化。",
      "how": "输入最近[[recent|168小时]]（7天）负荷、日历与电价，[[patch|每12小时分一组]]（共14片）编码近期走势，再接入后续历史参照输出未来[[horizon|24小时]]负荷。",
      "flow": [
        "最近7天曲线",
        "12小时分片",
        "提取近期走势"
      ],
      "detail": [
        "输入包含此前 168 小时的负荷、日历和价格，按时间顺序分为 14 片（每片 12 小时）并映射为 64 维时间单元。",
        "片内各小时保留独立顺序，不取 12 小时均值；通过全局单元与外生变量（日历、电价）做交叉注意力交互。",
        "输出层一次生成未来 24 个逐小时值，后续再与时钟历史和电价历史融合。"
      ],
      "example": "前几天全天各时段都比上周更忙，TimeXer 从一整周连续曲线中读出站点当前的整体活跃度。",
      "refs": [
        {
          "id": "timexer",
          "note": "直接采用 TimeXer 的分片编码与内外生交叉注意力作为近期走势骨干，再接入本文的历史检索与双路径融合。"
        }
      ]
    },
    {
      "id": "daily",
      "number": "02",
      "sectionGroup": "organization",
      "sectionTitle": "二、组织数据的方式",
      "name": "日周期同小时历史",
      "nav": "日周期同小时历史",
      "role": "按目标钟点抽取前 7 天记录",
      "group": "organization",
      "badge": "数据组织 · 日周期",
      "primary": "lstnet",
      "paperLabel": "LSTNet",
      "sectionLabel": "§3.4 · Recurrent-skip",
      "takeaway": "把每天同一钟点显式对齐，直接抓住日内作息。",
      "why": "LSTNet（SIGIR 2018）和 SparseTSF（ICML 2024）在用电与交通基准上共同证明：将相隔整天周期的同一钟点显式对齐，比纯顺序模型更能稳定捕获重复的日作息规律。",
      "how": "预测明天某一小时（如 12:00）时，显式抽取前[[daily|1–7天]]同一钟点的 7 条负荷记录，并附上各自当时的电价与档位。",
      "flow": [
        "目标12:00",
        "前1–7天12:00",
        "7条日周期记录"
      ],
      "detail": [
        "以目标小时为准逐条定位：预测明天 12:00，即直接取出过去 7 天每天 12:00 的记录。",
        "每条记录同时携带负荷值、是否可观测标记、历史总价、与目标价的差值及是否同档位。",
        "与 TimeXer 的连续近期走势互补，共同组成时钟路径的短期记忆。"
      ],
      "example": "连续曲线告诉模型“这几天整体变忙了”，前 7 天中午清单直接告诉模型“每天 12 点平时充多少”。",
      "refs": [
        {
          "id": "lstnet",
          "note": "借鉴“近期走势 + 同周期位置”互补思路，把跳跃循环连接改写为显式提供前 7 天同小时记录。"
        },
        {
          "id": "sparse",
          "note": "SparseTSF 用不足 1k 参数验证了跨天同相位重排的强归纳偏置；本研究将同小时记录保留原始值与价格条件送入融合模块。"
        }
      ]
    },
    {
      "id": "weekly",
      "number": "03",
      "sectionGroup": "organization",
      "sectionTitle": "二、组织数据的方式",
      "name": "周周期同星期历史",
      "nav": "周周期同星期历史",
      "role": "补充前 2–12 周同星期同小时记录",
      "group": "organization",
      "badge": "数据组织 · 周周期",
      "primary": "amara",
      "paperLabel": "Amara-Ouali 等",
      "sectionLabel": "§3.2 · 同星期、同时刻的9次观测",
      "takeaway": "工作日与周末节奏不同，需要多周同星期参照。",
      "why": "Amara-Ouali 等（WEVJ 2025，IF 3.3）在真实公共充电站负荷预测中表明，仅取过去 9 个同星期同时刻的历史就能形成强基线；近 7 天里只有 1 个同星期点，需要更长周周期覆盖。",
      "how": "沿着同一星期几、同一钟点向前扩展至前[[weekly|2–12周]]（新增 11 条），与近 7 天合为[[history|18条时钟历史]]，保留原始负荷与价格。",
      "flow": [
        "目标周二12:00",
        "前2–12周周二12:00",
        "18条时钟历史"
      ],
      "detail": [
        "近 7 天已包含上周同星期，因此从 2 周前取到 12 周前（距目标日 14、21、…、84 天），共补足 11 个位置。",
        "与前 1–7 天合起来共 18 条记录，兼顾近期变化与 12 周的周作息规律。",
        "原论文用 9 条记录求经验分位数；本研究保留逐条记录与价格条件交给网络融合。"
      ],
      "example": "预测周二 12:00 时，除了看昨天和上周二，还能看到更早 11 个周二中午的真实负荷。",
      "refs": [
        {
          "id": "amara",
          "note": "借鉴同星期、同时刻的历史筛选方式，从 9 次经验分位数扩展为前 1–12 周原始记录输入。"
        }
      ]
    },
    {
      "id": "known",
      "number": "04",
      "sectionGroup": "organization",
      "sectionTitle": "二、组织数据的方式",
      "name": "输入角色划分与因果边界",
      "nav": "输入角色与因果边界",
      "role": "区分过去观测与未来已知条件，严守起报边界",
      "group": "organization",
      "badge": "数据组织 · 输入规范",
      "primary": "tft",
      "paperLabel": "Temporal Fusion Transformer",
      "sectionLabel": "Figure 1 / §3 · 未来已知输入",
      "takeaway": "明天的负荷未知，但日历与已公布电价可提前输入。",
      "why": "TFT（IJF 2021，IF 5.7）在用电、交通与零售基准上显著超越 DeepAR 与 Seq2Seq，关键在于明确区分“过去观测”与“未来已知变量”；同时 GNA（2026）强调检索历史必须满足起报时的因果可得性。",
      "how": "把目标星期、钟点与[[known|已公布价表、日内价差]]作为未来已知条件输入预测与检索；历史负荷严格按[[origin|起报时刻]]已结束且结算的订单重建。",
      "flow": [
        "起报前已结算历史",
        "＋ 未来已知日历与价表",
        "规范化输入"
      ],
      "detail": [
        "历史观测只取 00:00 起报时刻前已经结束且已结算的订单记录，杜绝把跨午夜未完成订单的电量提前塞进输入。",
        "未来已知输入包含目标小时的星期、钟点、电费、服务费、总价、谷平峰尖档位以及[[spread|日内价差]]。",
        "这些已知条件既直接告诉模型明天的运行环境，也作为下一步电价工况检索的查询条件。"
      ],
      "example": "凌晨 00:00 起报预测当天 12:00：历史只用到 0 点前已结订单，但当天 12:00 已公布为低谷价可以提前输入。",
      "refs": [
        {
          "id": "tft",
          "note": "借鉴历史观测与未来已知输入的角色划分，把日历和已公布价表显式送入目标表示。"
        },
        {
          "id": "gna",
          "note": "遵循 GNA 的严格因果可用性原则：只检索起报时刻前已经完整观测到的历史记录。"
        }
      ]
    },
    {
      "id": "retrieval",
      "number": "05",
      "sectionGroup": "price",
      "sectionTitle": "三、价格侧参考与双路径融合",
      "name": "按电价工况检索历史",
      "nav": "按电价工况检索历史",
      "role": "调价后用“价档 + 入段位置”跨钟点找可比历史",
      "group": "price",
      "badge": "价格侧 · 文献借鉴",
      "primary": "xmatch",
      "paperLabel": "XMatch",
      "sectionLabel": "§3.2 · 按外部条件匹配历史",
      "takeaway": "调价使同钟点失配时，去历史中找相同电价工况。",
      "why": "XMatch（2026）在 12 个能源与电价外生预测基准上大幅领先 TimeXer 和 TFT，证明按未来外部条件检索历史响应模式比直接外推更稳健；近邻充电预测论文 Zhou 等（Applied Energy 2026，IF 12.2）也证明电价必须显式进入充电预测链路。",
      "how": "以目标小时的[[tiers|价档]]和[[offset|入段位置]]为条件，优先在过去 7 天（不足 7 条扩至 84 天）检索最多[[retrieval|7条同工况历史]]，允许跨钟点对齐。",
      "flow": [
        "新12:00 · 谷段第1小时",
        "匹配旧23:00 · 谷段第1小时",
        "最多7条同工况记录"
      ],
      "detail": [
        "当新价表把 12:00 从高峰改为低谷，过去 12:00 的记录已属于旧高价工况，此时去过去低谷（如 23:00）寻找同档位、相近入段位置的记录。",
        "排序规则：① 相同价档；② 进入该连续档位后的偏移距离最小；③ 距离相同时优先最近日期；若无同档位则按相近档位回退。",
        "不同于 Zhou 等在输出端用价格弹性矩阵做后修正，本研究把电价直接前移到历史检索阶段。"
      ],
      "example": "新低谷从 12:00 开始、旧低谷从 23:00 开始：新 12:00 对齐旧 23:00（入段位置 0），新 13:00 对齐旧次日 00:00（入段位置 1）。",
      "refs": [
        {
          "id": "xmatch",
          "note": "借鉴按未来外部条件匹配历史响应模式的思路，将原型树检索具体化为“价档 + 入段位置”规则。"
        },
        {
          "id": "price",
          "note": "Applied Energy 2026 近邻充电预测论文在输出端用价格弹性矩阵修正结果；本研究对照采用输入与历史检索两条路径引入价格。"
        }
      ]
    },
    {
      "id": "tariff",
      "number": "06",
      "sectionGroup": "price",
      "sectionTitle": "三、价格侧参考与双路径融合",
      "name": "电价路径与负荷起点",
      "nav": "电价路径与负荷起点",
      "role": "把同工况历史转化为去钟点的电价参考分支",
      "group": "price",
      "badge": "本文路径设计",
      "ownContext": "承接第 05 行的电价工况检索结果，构造独立的电价参考路径。",
      "takeaway": "先用同工况均值给出负荷水平起点，再结合目标价格细调。",
      "why": "调价首周，新低谷时段的负荷水平往往跳变很大；直接用检索出的同工况历史均值作为基础锚点，并去掉显式钟点标识，能避免模型被旧钟点的历史高/低水平拉偏。",
      "task": {
        "target": "同电价工况下的小时负荷参考",
        "history": "过去7天（不足7条扩至84天），最多取7条",
        "inputs": "同工况历史负荷与价格、目标星期与电价条件"
      },
      "how": "对选出的同工况负荷取[[anchor|平均值]]作为电价侧基础起点，同时将逐条记录与[[query|去钟点目标条件]]编码为电价路径表示。",
      "flow": [
        "最多7条同工况负荷",
        "均值作负荷起点",
        "去钟点电价表示"
      ],
      "detail": [
        "对可观测的同工况历史负荷求均值，直接提供该价格档位下的初步负荷量级（锚点）。",
        "逐条同工况记录保留负荷、历史总价、与目标价差、档位及入段偏移距离，经线性层映射为电价侧历史表示。",
        "电价路径的目标表示仅接收星期与价格条件，显式钟点留在时钟路径，让两条分支各司其职。"
      ],
      "example": "中午第一次变成低谷时，电价路径直接从过去低谷的平均负荷（如 300 kW）起步，而不被过去高价中午的低负荷拖低。",
      "refs": [],
      "diagram": [
        "检索到的同工况负荷",
        "可观测记录均值 → 负荷起点（锚点）",
        "历史记录 + 目标星期与价格 → 电价路径表示"
      ],
      "designNote": "该分支承接电价检索结果，输出基础负荷起点与电价内部表示，送入下一步双路径融合。"
    },
    {
      "id": "fusion",
      "number": "07",
      "sectionGroup": "price",
      "sectionTitle": "三、价格侧参考与双路径融合",
      "name": "双路径固定融合",
      "nav": "双路径固定融合",
      "role": "合并时钟作息路径与电价工况路径，输出 24 小时预测",
      "group": "price",
      "badge": "本文组合方式",
      "ownContext": "整合 TimeXer 近期走势、18 条时钟历史与 7 条电价工况历史，形成最终预测（Dual_NoGate）。",
      "takeaway": "同时保留“以前这个点怎么充”和“类似电价怎么充”。",
      "why": "充电行为由出行作息和价格激励共同决定：平时两路一致，调价后彼此互补。固定 0.5/0.5 融合加可学习残差修正既稳定又不易过拟合，实测优于复杂的可学习门控。",
      "task": {
        "target": "充电站未来一天逐小时充电负荷（24点）",
        "history": "近期168小时 + 时钟18条（近84天）+ 电价最多7条（近84天）",
        "inputs": "时钟路径基础项与表示、电价路径均值起点与表示"
      },
      "how": "两路基础项与内部表示分别按[[fusion|0.5 / 0.5 固定融合]]，再经输出层学习残差修正，一次输出未来[[horizon|24小时]]充电负荷。",
      "flow": [
        "时钟路径 + 电价路径",
        "0.5 / 0.5 固定融合",
        "学习修正 → 24小时预测"
      ],
      "detail": [
        "时钟路径 = TimeXer 近期 168 小时表示 + 目标日历与价格 + 18 条同钟点历史，产生时钟基础项与时钟表示。",
        "电价路径 = 目标星期与价格 + 最多 7 条同工况历史 + 历史均值起点，产生电价基础项与电价表示。",
        "两侧基础项各取 0.5 相加，两侧表示各取 0.5 融合后由输出头预测修正项，最终输出 = 融合基础项 + 学习修正。"
      ],
      "example": "如同拿着两张参考表预测明天 12 点：一张写“以前 12 点怎么充”，一张写“以前低谷第 1 小时怎么充”，合并后再由模型微调。",
      "refs": [],
      "diagram": [
        "时钟基础项 × 0.5 ＋ 电价均值起点 × 0.5",
        "时钟表示 × 0.5 ＋ 电价表示 × 0.5",
        "融合表示 → 输出层学习修正",
        "融合基础项 ＋ 修正 → 未来24小时负荷"
      ],
      "designNote": "0.5 混合基础项与内部表示，最终输出仍包含神经网络学习得到的逐小时修正。"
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
      "title": "12小时分一组是什么意思",
      "plain": "像把12行小时记录放在一页：只是分组来读，每一行仍对应一个小时。",
      "example": "这一组里，8点、9点、10点的负荷仍是三个值。模型读完后，也分别预测明天8点、9点、10点。",
      "detail": "模型按时间顺序学习变化。每12小时分一组，不等于每12小时才预测一次。当前输出仍是每小时一个值。"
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
      "detail": "最终预测 = 融合基础项 + 学习修正。0.5 固定混合两条路径的基础项和内部表示，实测比复杂的可学习门控更稳定。"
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
      "summary": "小时电价（5个电力市场）、用电量、路况、变压器油温与气象",
      "rows": [
        [
          "短期电价（EPF）",
          "NP、PJM、BE、FR、DE 五个电力市场的小时电价（内生目标 + 2条外生预测）。"
        ],
        [
          "长期多变量基准",
          "ECL 用电量、Traffic 道路占有率、ETTh/ETTm 变压器变量、Weather 气象变量。"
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
      "summary": "电价：未来24小时；长期基准：未来96～720步（4～30天等）",
      "rows": [
        [
          "短期电价（EPF）",
          "过去 168 小时 → 未来 24 小时（每小时 1 个预测值）。"
        ],
        [
          "长期基准",
          "过去 96 步 → 未来 96 / 192 / 336 / 720 步。"
        ],
        [
          "各数据集采样间隔",
          "ECL、Traffic、ETTh 为 1 小时/步；ETTm 为 15 分钟/步；Weather 为 10 分钟/步。"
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
      "note": ""
    },
    "inputs": {
      "summary": "目标历史曲线 + 外部辅助序列（如电网负荷预测、风电预测）",
      "rows": [
        [
          "目标历史",
          "待预测电价、用电量或温度的历史观测序列。"
        ],
        [
          "电价外生变量",
          "每个电力市场配 2 条外生序列，如系统负荷预测、风电/光伏发电预测。"
        ],
        [
          "长期任务外生变量",
          "如 6 个电力负荷指标辅助预测变压器油温，或多项气象变量辅助预测目标指标。"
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
    },
    "history": {
      "summary": "电价：过去168小时（7天）；长期基准：过去96个采样点",
      "rows": [
        [
          "短期电价（EPF）",
          "参考过去 168 小时（7 天，每小时 1 个点），预测未来 24 小时。"
        ],
        [
          "长期基准（按小时）",
          "ECL、Traffic、ETTh 每小时 1 个点，参考过去 96 小时（4 天），预测未来 96～720 小时（4～30 天）。"
        ],
        [
          "长期基准（高频）",
          "ETTm 每 15 分钟 1 个点（过去 96 点 = 1 天）；Weather 每 10 分钟 1 个点（过去 96 点 = 16 小时）。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SS0.SSS0.Px3.p1.1",
          "label": "§4 · 窗口与预测长度"
        },
        {
          "id": "A1.SS1.p1.1",
          "label": "附录A.1 · 采样间隔"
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
      "summary": "用电量、道路占有率、光伏发电量、日汇率",
      "rows": [
        [
          "Electricity",
          "321 个用户的逐小时用电量。"
        ],
        [
          "Traffic",
          "道路传感器逐小时占有率。"
        ],
        [
          "Solar-Energy",
          "137 座光伏电站每 10 分钟发电量。"
        ],
        [
          "Exchange-Rate",
          "8 个国家的日汇率。"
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
      "summary": "用电/交通：提前3～24小时；光伏：30～240分钟；汇率：3～24天",
      "rows": [
        [
          "电力 / 交通",
          "提前 3、6、12、24 小时预测单点值。"
        ],
        [
          "太阳能",
          "提前 30、60、120、240 分钟。"
        ],
        [
          "汇率",
          "提前 3、6、12、24 天。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SS5.p1.1",
          "label": "§4.5 · 预测跨度"
        },
        {
          "id": "S3.SS1.p1.1",
          "label": "§3.1 · 任务定义"
        }
      ],
      "note": ""
    },
    "inputs": {
      "summary": "多变量历史观测矩阵（多用户用电、多路段流量、多电站出力）",
      "rows": [
        [
          "输入字段",
          "多用户、多路段传感器、多光伏电站或汇率的同步历史观测窗口。"
        ],
        [
          "周期参数",
          "显式指定周期步长 p（如日周期 24 小时），用于跨天同相位跳跃连接。"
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
    },
    "history": {
      "summary": "验证集在1～512步中优选（用电/交通最多约21天，跳连周期24小时）",
      "rows": [
        [
          "历史窗口长度",
          "在验证集上从 {1, 2, 4, 8, 16, 32, 64, 128, 256, 512} 步中选择最优窗口。"
        ],
        [
          "按小时换算",
          "用电和交通按 1 小时采样，24～512 步对应过去 1～21 天。"
        ],
        [
          "周期跳跃间隔",
          "用电和交通的跳跃间隔设为 24 步（1 天），直接连接每天同一钟点。"
        ]
      ],
      "sources": [
        {
          "id": "S3.SS1.p1.1",
          "label": "§3.1 · 输入窗口"
        },
        {
          "id": "S4.SS4.p1.1",
          "label": "§4.4 · 窗口与周期设置"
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
      "summary": "用电量、道路占有率、零售商品销量、股指波动率",
      "rows": [
        [
          "Electricity",
          "370 个用户的逐小时用电量。"
        ],
        [
          "Traffic",
          "440 条高速公路的逐小时占有率。"
        ],
        [
          "Retail",
          "Favorita 零售商品日销量（对数尺度）。"
        ],
        [
          "Volatility",
          "31 个股指的日已实现波动率。"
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
      "summary": "用电/交通：未来24小时；零售：未来30天；波动率：未来5交易日",
      "rows": [
        [
          "电力 / 交通",
          "过去 168 小时 → 未来 24 小时（多步分位数）。"
        ],
        [
          "零售",
          "过去 90 天 → 未来 30 天。"
        ],
        [
          "波动率",
          "过去 252 个交易日 → 未来 5 个交易日。"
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
      "note": ""
    },
    "inputs": {
      "summary": "三类输入：过去观测序列 + 未来已知变量（日历/促销）+ 静态属性",
      "rows": [
        [
          "过去已观测",
          "历史目标值与只能在事后观测到的外生序列。"
        ],
        [
          "未来预先已知",
          "起报时就确定的未来变量，如时刻、星期、节假日、促销排期。"
        ],
        [
          "静态元数据",
          "不随时间变化的实体标识，如用户 ID、商品类目、门店位置。"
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
    },
    "history": {
      "summary": "用电/交通：过去168小时（7天）；零售：90天；波动率：252交易日",
      "rows": [
        [
          "电力 / 交通",
          "参考过去 168 小时（7 天），一次预测未来 24 小时。"
        ],
        [
          "零售销量",
          "参考过去 90 天，预测未来 30 天。"
        ],
        [
          "市场波动率",
          "参考过去 252 个交易日（约 1 年），预测未来 5 个交易日。"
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
      "summary": "公共充电站汇总负荷及0.1～0.9分位数区间",
      "rows": [
        [
          "预测对象",
          "Palo Alto 公共充电站 2019 年汇总负荷曲线（每 15 分钟一个点）。"
        ],
        [
          "曲线还原",
          "由充电会话的到达时刻、充电时长与充电量还原并累加为站点总负荷。"
        ],
        [
          "预测输出",
          "0.1 至 0.9 共 9 个分位数，以及目标覆盖率 80% 的预测区间。"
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
      "summary": "覆盖日前（次日）、中期（数天至数周）与实时在线区间校准",
      "rows": [
        [
          "日前 · 自下而上",
          "用 SARIMA + GMM 预测次日会话数与单次会话，再合成次日负荷。"
        ],
        [
          "中期 · 直接预测",
          "面向数天至数周，用 GAM / GAMLSS / QGAM 直接建模分位数。"
        ],
        [
          "实时 · 区间校准",
          "根据最新观测误差通过共形预测在线校准区间。"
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
          "label": "§4.1 · 评估设置"
        }
      ],
      "note": ""
    },
    "inputs": {
      "summary": "历史充电负荷/会话记录、时刻/星期/季节、温度/风速/湿度",
      "rows": [
        [
          "直接分位数模型",
          "历史汇总负荷；时刻、星期、季节；温度、风速、相对湿度。"
        ],
        [
          "自下而上会话模型",
          "历史每日会话数、到达时刻、充电时长、充电量（按星期拟合分布）。"
        ],
        [
          "同星期基线",
          "过去 9 个同星期、同时刻的历史负荷值。"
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
    },
    "history": {
      "summary": "同星期基线取过去9周同星期同时刻；学习模型用历史滚动重训",
      "rows": [
        [
          "同星期持续性基线",
          "直接取过去 9 周的“同星期、同时刻”负荷观测计算经验分位数。"
        ],
        [
          "训练与更新窗口",
          "在 2019 年数据上划分训练/校准/测试集，每两周重新拟合模型一次。"
        ]
      ],
      "sources": [
        {
          "id": "amara-p5-b7",
          "label": "§3.2 · 9条同星期记录"
        },
        {
          "id": "amara-p7-b9",
          "label": "§4.1 · 划分与重训设置"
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
      "summary": "用电量、道路占有率、变压器油温与气象",
      "rows": [
        [
          "主实验（小时级）",
          "ETTh1、ETTh2、Electricity（用电量）、Traffic（路况），均具明显日周期。"
        ],
        [
          "扩展实验（高频）",
          "ETTm1/m2（15 分钟采样）、Weather（10 分钟采样）。"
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
      "summary": "未来96 / 192 / 336 / 720步（小时数据即4 / 8 / 14 / 30天）",
      "rows": [
        [
          "主实验预测范围",
          "未来 96、192、336、720 小时，即 4、8、14、30 天。"
        ],
        [
          "高频扩展数据",
          "同样预测未来 96～720 步（ETTm 为 1～7.5 天，Weather 为 16 小时～5 天）。"
        ]
      ],
      "sources": [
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
      "summary": "各变量自身历史曲线 + 已知周期长度（如日周期24步）",
      "rows": [
        [
          "输入字段",
          "单变量自身历史序列（多通道共享同一组极小参数）。"
        ],
        [
          "周期先验",
          "日周期步长 w（小时级为 24），将跨天同钟点排入同一子序列预测。"
        ]
      ],
      "sources": [
        {
          "id": "sparse-p2-b23",
          "label": "§3 · 任务定义"
        },
        {
          "id": "sparse-p3-b6",
          "label": "§3.2 · 跨周期预测"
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
    },
    "history": {
      "summary": "默认过去720步（小时数据即过去30天，按日周期24小时拆列）",
      "rows": [
        [
          "主实验历史长度",
          "默认参考过去 720 小时（30 天），按周期 w=24 拆为 24 条同小时子序列（每条 30 个历史日）。"
        ],
        [
          "高频扩展数据",
          "ETTm 每 15 分钟采样（720 步 = 7.5 天）；Weather 每 10 分钟采样（720 步 = 5 天）。"
        ]
      ],
      "sources": [
        {
          "id": "sparse-p5-b32",
          "label": "§4.1 · 输入长度"
        },
        {
          "id": "sparse-p3-b6",
          "label": "§3.2 · 跨周期重排"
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
      "summary": "电力市场电价、火电/风电功率、水库水位（12个数据集）",
      "rows": [
        [
          "电力市场电价",
          "NP、PJM、BE、FR、DE 五个欧洲/北美市场小时电价。"
        ],
        [
          "发电出力",
          "Energy 火电出力；Sdwpfh1/h2（1 小时）、Sdwpfm1/m2（30 分钟）风电功率。"
        ],
        [
          "水文水位",
          "Colbun、Rapel 两座水库日水位。"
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
      "summary": "电价/发电：未来24步（1天）或360步（15天）；水位：10天或30天",
      "rows": [
        [
          "电价 / 火电 / 风电 h",
          "每步 1 小时，短期预测未来 24 小时，长期预测未来 360 小时（15 天）。"
        ],
        [
          "风电 m 系列",
          "每步 30 分钟，预测未来 24 步（12 小时）或 360 步（7.5 天）。"
        ],
        [
          "水库水位",
          "按天采样，预测未来 10 天或 30 天。"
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
      "summary": "历史目标曲线 + 历史与未来外生条件（负荷/风电预测、降水、气象）",
      "rows": [
        [
          "核心输入",
          "历史目标曲线、历史外生序列以及预测期已知/预报的未来外生条件。"
        ],
        [
          "电价任务",
          "各电力市场的系统负荷预测、风电/发电预测等外部序列。"
        ],
        [
          "水库与风电",
          "水库用降水与支流入流；风电用 6 项 ERA5 气象变量。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SSx1.p1.1",
          "label": "§4 · 外生输入设定"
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
    },
    "history": {
      "summary": "短期168步（7天）/ 长期720步（30天）+ 训练集原型树历史库",
      "rows": [
        [
          "电价/发电（短期）",
          "当前窗口过去 168 步（1 小时采样即 7 天）→ 预测未来 24 步（1 天）。"
        ],
        [
          "电价/发电（长期）",
          "当前窗口过去 720 步（30 天）→ 预测未来 360 步（15 天）。"
        ],
        [
          "水库水位",
          "过去 60 天 → 未来 10 天；过去 180 天 → 未来 30 天。"
        ],
        [
          "历史原型库",
          "从整个训练集提取“外部条件 → 目标响应”的对齐局部模式存入原型树。"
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
    }
  },
  "gna": {
    "type": "preprint",
    "checkedAt": "2026-12-21",
    "metric": null,
    "target": {
      "summary": "交通流量（PEMS/Traffic）、用电量（ECL/ETT）、光伏与天气",
      "rows": [
        [
          "交通",
          "PEMS03/04/07/08（5 分钟采样）与 Traffic（1 小时采样）。"
        ],
        [
          "电力与能源",
          "ECL 用电量、ETTh/ETTm 变压器变量、Solar 光伏发电。"
        ],
        [
          "气象",
          "Weather 多项气象观测，共 12 个标准多变量基准。"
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
      "summary": "交通PEMS：未来1～8小时（12～96步）；其余基准：未来96～720步",
      "rows": [
        [
          "交通 PEMS（5 分钟/步）",
          "过去 96 步（8 小时）→ 未来 12 / 24 / 48 / 96 步（1 / 2 / 4 / 8 小时）。"
        ],
        [
          "其余 8 个基准",
          "过去 96 步 → 未来 96 / 192 / 336 / 720 步（按数据集分别为 1 小时 / 15 分钟 / 10 分钟步长）。"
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
      "summary": "当前96步多变量窗口 + 检索到的相似历史及后续走势 + 日历时间戳",
      "rows": [
        [
          "当前窗口",
          "最近 96 步多变量观测输入骨干模型。"
        ],
        [
          "检索近邻",
          "整窗口近邻 + 单变量精细近邻及其后续已发生的真实走势。"
        ],
        [
          "时间辅助",
          "带时间戳的数据集结合日历信息匹配，PEMS 与 Solar 不使用日历。"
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
    },
    "history": {
      "summary": "当前窗口96步 + 全训练集因果历史库（仅检索后续已观测完的窗口）",
      "rows": [
        [
          "当前回看窗口",
          "所有数据集统一取最近 96 步（PEMS 为 8 小时，小时数据为 4 天，15 分钟数据为 1 天）。"
        ],
        [
          "历史检索库",
          "在更早训练集上检索相似片段及其后续实际曲线，严格要求该后续段在起报前已完整观测。"
        ]
      ],
      "sources": [
        {
          "id": "S3",
          "label": "§3 · 检索与因果边界"
        },
        {
          "id": "S4.SS0.SSS0.Px2.p1.1",
          "label": "§4 · 统一96步窗口"
        },
        {
          "id": "A3.T7",
          "label": "附录C · 表7：时间设置"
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
      "summary": "电动汽车多步充电负荷（中国中部某城市实测数据）",
      "rows": [
        [
          "预测对象",
          "气象与电价波动条件下的多步电动汽车充电负荷。"
        ],
        [
          "数据来源",
          "中国中部某城市真实充电数据（当前仅基于公开摘要）。"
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
      "summary": "多步连续充电负荷（Seq2Seq一次输出，摘要未列具体步数）",
      "rows": [
        [
          "预测形式",
          "采用 Seq2Seq 一次输出未来多个时点的充电负荷，缓解滚动误差累积。"
        ],
        [
          "摘要范围",
          "公开摘要未注明具体步数与采样间隔。"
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
      "summary": "历史充电负荷 + 互信息筛选的关键气象因子 + 价格弹性矩阵",
      "rows": [
        [
          "气象筛选",
          "通过近邻互信息估计与自适应筛选，保留强相关、低冗余气象因素。"
        ],
        [
          "电价引入",
          "在 Seq2Seq-TCN-LSTMA 预测后，用价格弹性矩阵修正负荷预测值。"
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
      "summary": "Seq2Seq-TCN-LSTMA 与价格弹性修正（摘要未列具体对照名单）",
      "rows": [
        [
          "提出方法",
          "近邻互信息气象筛选 + Seq2Seq-TCN-LSTMA + 价格弹性矩阵修正。"
        ],
        [
          "实验说明",
          "摘要报告在真实城市数据上验证了误差降低与稳健性，未列出全部对比基线名称。"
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
    "history": {
      "summary": "多步历史负荷与气象序列（摘要未披露具体回看步数）",
      "rows": [
        [
          "序列输入",
          "采用 Seq2Seq-TCN-LSTMA 接收历史多步负荷与筛选后的气象序列。"
        ],
        [
          "摘要范围",
          "公开摘要未列出具体历史窗口长度与采样间隔。"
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
