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
      "section": "§4 · 岭回归价格弹性矩阵与负荷修正 · 第6页",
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
      "level": "方法原文",
      "brief": "本文针对气象与电价波动对电动汽车充电负荷预测的影响，先用 K 近邻互信息自适应筛选关键气象因子，再以 9 天历史通过 Seq2Seq-TCN-LSTMA 输出未来 24 小时预测，并在输出端引入岭回归估计的 24×24 价格弹性矩阵修正电价调整后的跨时段负荷变化（调价日 MAE 降 59.4%、MAPE 降至 5.47%）。",
      "locator": "PDF page 6, Section 4.1–4.2"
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
      "license": "Wang et al., NeurIPS 2024 · CC BY-NC-ND 4.0",
      "brief": "本文解决“如何把外部变量有效融入时序 Transformer 预测”的问题：先将目标曲线切分为时间片段以保留局部走势，再将每条外部变量整体编码，并通过可学习的全局标记在交叉注意力中桥接两者，在 5 个电力市场与 7 个主流时序基准上取得领先表现。"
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
      "pdfLabel": "§3.4 · Recurrent-skip",
      "brief": "本文面向同时具有短期波动和长期日周期的多变量时序（如用电量、交通流量）：先用卷积和循环层提取短期局部变化，再用跨周期跳跃连接直接把每天同一钟点的隐藏状态相连，并结合线性自回归项稳住数值尺度，显著提升了周期负荷预测精度。"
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
      "pdfLabel": "Figure 1 · 未来已知输入",
      "brief": "本文提出面向多步时序预测的 Temporal Fusion Transformer，核心思路是将输入明确划分为静态属性、过去观测和未来已知变量三类，配合变量选择网络、局部循环编码与可解释多头注意力，在电力、交通和零售基准上显著领先。"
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
      "license": "Zhang et al., 2026 · CC BY 4.0",
      "brief": "本文提出通过外生条件匹配来增强时序预测：先从训练集提取“外部条件模式 → 目标响应模式”的局部对应关系并组织为分层原型树，预测时直接用已知未来外生条件检索最匹配的历史响应，在 12 个电力与能源基准上大幅超越 TimeXer 与 TFT。"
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
      "license": "Lin et al., ICML 2024 · PMLR / CC BY 4.0 · 原页未改动",
      "brief": "本文从“周期与趋势解耦”出发，将长序列按固定周期（如 24 小时）重排为多条跨天同钟点子序列，再用一组共享的极小线性参数预测各子序列并还原回原时间轴，以不到 1000 个参数在用电、交通等小时基准上达到一线精度。"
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
      "license": "Uhse, 2026 · CC BY 4.0",
      "brief": "本文提出面向多变量时序的检索增强层 GNA：在严格遵守“只检索起报时刻前已完整观测完的历史及其后续”这一因果边界的前提下，同时检索整窗口近邻与单变量精细近邻，并由门控融合历史后续走势与骨干预测，在 12 个基准中 8 个取得最优 MSE。"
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
      "locator": "PDF page 5, Section 3.2",
      "brief": "本文面向公共电动汽车充电站的概率负荷预测，在 Palo Alto 真实充电站数据上系统比较了直接分位数模型、自下而上会话模拟与在线区间校准，同时展示了“取过去 9 周同星期同时刻观测”即可形成强基准，凸显了充电负荷的强周重复性。"
    },
    "coreg": {
      "short": "CoReG",
      "year": "2027",
      "venue": "ICLR",
      "relation": "双检索对称融合依据",
      "title": "Complementary Retrieval Geometries for Enhancing Multivariate Time Series Forecasting",
      "authors": "Xu, Liu, Wang, Chen & Liu",
      "section": "§3.1 / §3.5 / 附录 D.10 · 双检索几何与 FixedMean 0.5/0.5 对称融合",
      "url": "https://arxiv.org/abs/2612.28937",
      "reader": "https://arxiv.org/html/2612.28937",
      "quote": "FixedMean provides a reasonable, lightweight, and stable default rule for merging the two prediction views.",
      "translation": "FixedMean为合并两个预测视图提供了一种合理、轻量且稳定的默认规则。",
      "reading": "CoReG构建TimeGeo（时间波形）与RoleGeo（系统角色）两条互补检索路径，并用固定0.5/0.5的FixedMean CoMerge融合两路视图。",
      "sourceFlow": [
        "TimeGeo 时间检索",
        "RoleGeo 角色检索",
        "FixedMean 0.5/0.5 融合"
      ],
      "oursTitle": "借用双检索对称融合，但电价路径独立建均值锚点应对调价翻转",
      "ours": "保留时钟作息与电价工况两条独立路径的固定0.5/0.5融合；同时把电价检索改为基于未来已知价档，并用同工况均值作独立锚点。",
      "oursFlow": [
        "时钟路径",
        "电价工况路径（均值锚点）",
        "0.5/0.5 融合＋学习修正"
      ],
      "why": "CoReG（ICLR 2027）在10个数据集、7种骨干的70组实验里全面降低MAE（均值降10.12%），并在附录D.10专门证实固定0.5/0.5融合比复杂学习门控更稳健。",
      "difference": "CoReG依赖历史平稳跨变量关系与共享冻结骨干锚点；本研究针对非平稳分时电价翻转，改用未来已知价档检索并给电价路设独立均值起点。",
      "brief": "本文针对现有检索增强预测只用单一相似性准则的局限，提出双检索几何框架 CoReG：用 TimeGeo 匹配目标自身时间波形、用 RoleGeo 匹配多变量系统角色，再以零参数 FixedMean（0.5/0.5）对称融合两路视图，在 10 个基准、7 种骨干的全部 70 组对比中均降低 MAE（均值降 10.12%），并证明固定融合优于复杂学习门控。",
      "locator": "A4.SS10.p1.1",
      "level": "方法与消融原文"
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
      "why": "NeurIPS 2024 顶会主干，在 12 个电力与时序基准领先；原生支持“目标曲线 ＋ 外生电价”。",
      "how": "读最近[[recent|7天]]负荷，[[patch|12小时分片]]编码内生走势；以可观测标记、站点尺度与过去星期作外生向量交互。",
      "flow": [
        "近7天曲线",
        "12h分片",
        "近期走势"
      ],
      "detail": [
        "内生变量为过去 168 小时归一化充电负荷，按时间顺序分为 14 片（每片 12 小时）并映射为 64 维时间单元，再拼 1 个可学习全局标记。",
        "直接进入 TimeXer 的 9 个外生向量为：历史可观测标记（1 维）、训练期 P90 负荷量级（1 维）和过去 7 天星期独热（7 维），每列整段 168 小时压成 1 个 64 维向量与全局标记交叉注意力交互。",
        "输出近期表示与基础预测后，在融合层接入未来已知日历、电价以及两条历史参照路径。"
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
      "why": "LSTNet / SparseTSF 验证：显式对齐每天同一钟点，能稳定抓住日作息规律。",
      "how": "取前[[daily|7天]]同一钟点负荷，保留当时电价。",
      "flow": [
        "目标12:00",
        "前7天12:00",
        "7条日周期"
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
      "why": "真实充电站论文（IF 3.3）验证同星期规律强；近 7 天仅 1 个同星期点，需向前补齐。",
      "how": "补前[[weekly|2–12周]]同星期同小时，共[[history|18条时钟历史]]。",
      "flow": [
        "目标周二12点",
        "前2–12周周二",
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
      "why": "TFT（IF 5.7）确立“过去观测 / 未来已知”划分；GNA 强调检索严守起报因果边界。",
      "how": "输入[[known|目标日历与已公布电价]]；历史限[[origin|起报前]]已结算订单。",
      "flow": [
        "起报前已结算",
        "＋ 已知日历/价表",
        "输入边界"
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
      "why": "XMatch 在 12 个能源/电价基准超越 TimeXer 与 TFT，证明按条件找历史更稳；Applied Energy 2026（IF 12.2）验证电价关键作用。",
      "how": "按[[tiers|价档]]＋[[offset|入段位置]]跨钟点检索最多[[retrieval|7条同工况]]。",
      "flow": [
        "新12点·谷首时",
        "匹配旧23点·谷首时",
        "7条同工况"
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
      "badge": "本文核心设计 · 锚点依据",
      "ownContext": "承接第 05 行同工况检索结果，设独立均值起点并去钟点；数值基线＋残差思想呼应 LSTNet §3.6 与 GNA §3.4。",
      "takeaway": "先用同工况均值给出负荷水平起点，再结合目标价格细调。",
      "why": "LSTNet §3.6 与 GNA §3.4 指出：尺度跳变时需用显式数值基线托底，神经网络只学修正；我们针对调价进一步给电价路设独立同工况均值起点并去掉钟点，防止被旧中午拉偏。",
      "task": {
        "target": "同工况小时负荷参考",
        "history": "7天（扩至84天）",
        "inputs": "同工况负荷/电价、目标星期与电价"
      },
      "how": "取同工况[[anchor|均值作起点]]，配合[[query|星期与电价]]编码电价路径。",
      "flow": [
        "同工况负荷",
        "均值作起点",
        "电价路径表示"
      ],
      "detail": [
        "对可观测的同工况历史负荷求均值，直接提供该价格档位下的初步负荷量级（锚点）。",
        "逐条同工况记录保留负荷、历史总价、与目标价差、档位及入段偏移距离，经线性层映射为电价侧历史表示。",
        "电价路径的目标表示仅接收星期与价格条件，显式钟点留在时钟路径，让两条分支各司其职。"
      ],
      "example": "中午第一次变成低谷时，电价路径直接从过去低谷的平均负荷（如 300 kW）起步，而不被过去高价中午的低负荷拖低。",
      "refs": [
        {
          "id": "lstnet",
          "note": "LSTNet §3.6 指出纯神经网络对非周期数值尺度跳变不敏感，需拆分为线性数值基线＋神经网络非线性修正。"
        },
        {
          "id": "gna",
          "note": "GNA §3.4 将检索到的历史真实后续值直接加权平均作为显式预测基础项，再叠加骨干与条件修正。"
        }
      ],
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
      "badge": "借鉴 CoReG 对称融合",
      "takeaway": "同时保留“以前这个点怎么充”和“类似电价怎么充”。",
      "why": "CoReG（ICLR 2027）在 10 个基准、7 种骨干（70 组）上验证双路径互补检索全面降 MAE（-10.12%），并证明固定 0.5/0.5 对称融合比 4 种可学习门控更稳健；我们在充电站调价消融中也得到一致结论。",
      "task": {
        "target": "充电站未来24小时负荷",
        "history": "7天 ＋ 84天历史库",
        "inputs": "时钟路径、电价路径参考结果"
      },
      "how": "时钟与电价两路基础项及表示各按[[fusion|0.5 / 0.5 融合]]，叠加输出层残差修正，一次输出未来[[horizon|24小时]]。",
      "flow": [
        "时钟＋电价两路",
        "0.5/0.5融合",
        "24h预测"
      ],
      "detail": [
        "时钟路径 = TimeXer 近期 168 小时表示 + 目标日历与价格 + 18 条同钟点历史，产生时钟基础项与时钟表示。",
        "电价路径 = 目标星期与价格 + 最多 7 条同工况历史 + 历史均值起点，产生电价基础项与电价表示。",
        "两侧基础项各取 0.5 相加，两侧表示各取 0.5 融合后由输出头预测修正项，最终输出 = 融合基础项 + 学习修正。"
      ],
      "example": "如同拿着两张参考表预测明天 12 点：一张写“以前 12 点怎么充”，一张写“以前低谷第 1 小时怎么充”，合并后再由模型微调。",
      "refs": [
        {
          "id": "coreg",
          "note": "借鉴 CoReG 的双路径互补检索与 FixedMean（0.5/0.5）对称融合框架；差异在于我们的电价路按未来已知价档检索并使用独立同工况均值锚点。"
        }
      ],
      "diagram": [
        "时钟基础项 × 0.5 ＋ 电价均值起点 × 0.5",
        "时钟表示 × 0.5 ＋ 电价表示 × 0.5",
        "融合表示 → 输出层学习修正",
        "融合基础项 ＋ 修正 → 未来24小时负荷"
      ],
      "designNote": "0.5 混合基础项与内部表示，最终输出仍包含神经网络学习得到的逐小时修正。",
      "primary": "coreg",
      "paperLabel": "CoReG",
      "sectionLabel": "§3.1 / §3.5 / 附录 D.10 · 双检索几何与 FixedMean 0.5/0.5"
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
      "summary": "电价、用电量、交通、气象",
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
      "summary": "未来1天（电价）/ 4–30天",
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
      "summary": "目标历史 ＋ 外生序列（负荷/风电预测）",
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
      "summary": "iTransformer、PatchTST 等 9 种",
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
      "summary": "7天",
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
      "summary": "用电量、路况、光伏、汇率",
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
      "summary": "提前 3–24 小时",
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
      "summary": "多用户历史曲线 ＋ 日周期步长",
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
      "summary": "AR、RNN-GRU、TRMF 等 7 种",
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
      "summary": "1–21天",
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
      "summary": "用电量、路况、销量、波动率",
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
      "summary": "未来1天（电力）/ 30天（零售）",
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
      "summary": "过去观测 ＋ 未来已知日历 ＋ 静态属性",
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
      "summary": "7天 / 90天",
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
      "summary": "公共充电站负荷与区间",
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
      "summary": "次日（日前）及数周",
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
      "summary": "历史负荷/会话、日历、气象",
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
      "summary": "同星期基线、QGAM、GAMLSS、SARIMA+GMM",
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
      "summary": "63天（9周）",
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
      "summary": "用电量、路况、变压器油温",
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
      "summary": "未来 4 / 8 / 14 / 30 天",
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
      "summary": "单变量历史曲线 ＋ 日周期步长",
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
      "summary": "FITS、DLinear、PatchTST 等 9 种",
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
      "summary": "30天",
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
      "summary": "电价、发电功率、水库水位",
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
      "summary": "未来1天 / 15天（电价与发电）",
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
      "summary": "目标历史 ＋ 历史/未来外生条件",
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
      "summary": "TimeXer、TFT、TiDE 等 10 种",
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
      "summary": "7天 / 30天",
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
      "summary": "交通、用电量、光伏、天气",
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
      "summary": "未来 1–8 小时（交通）/ 4–30 天",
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
      "summary": "近期窗口 ＋ 相似历史后续 ＋ 日历",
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
      "summary": "GridTST、iTransformer、GTR、RAFT 等 18 种",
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
      "summary": "4天 ＋ 历史库",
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
    "checkedAt": "2026-12-24",
    "metric": {
      "value": "12.2",
      "year": 2025,
      "releaseYear": 2026,
      "source": "https://www.sciencedirect.com/journal/applied-energy/about/insights",
      "sourceLabel": "Elsevier · Journal Insights"
    },
    "target": {
      "summary": "城市主城区逐小时充电负荷",
      "rows": [
        [
          "预测对象",
          "中国中部某城市主城区逐小时电动汽车充电负荷。"
        ],
        [
          "数据跨度",
          "2023 年 1 月 1 日至 12 月 12 日，及 2024 年 3 月 1 日至 8 月 31 日（含 2024 年 6 月新工商业分时电价调整）。"
        ]
      ],
      "sources": [
        {
          "id": "price-p6-b53",
          "label": "§5 · 案例数据说明"
        },
        {
          "id": "price-p10-b4",
          "label": "§5.3 · 2024年6月调价场景"
        }
      ],
      "note": ""
    },
    "history": {
      "summary": "9天",
      "rows": [
        [
          "输入序列长度",
          "参考过去 9 天逐小时序列（表 1：Input sequence length = 9 days）。"
        ],
        [
          "弹性矩阵估计",
          "利用历史逐日对数差分拟合 24×24 跨时段岭回归价格弹性矩阵。"
        ]
      ],
      "sources": [
        {
          "id": "price-p6-b58",
          "label": "表1 · 输入序列长度（9天）"
        },
        {
          "id": "price-p6-b1",
          "label": "§4.1 · 24×24 弹性矩阵"
        }
      ],
      "note": ""
    },
    "horizon": {
      "summary": "未来24小时（逐小时）",
      "rows": [
        [
          "预测跨度",
          "一次输出未来 24 小时逐小时充电负荷（表 1：Prediction length = 24 h）。"
        ],
        [
          "评估场景",
          "常态四季典型日（4/7/10/12 月 21 日）、气象剧变日（4 月 22 日、11 月 10 日）及 2024 年 6 月 1 日调价日。"
        ]
      ],
      "sources": [
        {
          "id": "price-p6-b58",
          "label": "表1 · 预测长度（24小时）"
        },
        {
          "id": "price-p6-b55",
          "label": "§5.1 · 常态场景测试日"
        }
      ],
      "note": ""
    },
    "inputs": {
      "summary": "历史充电负荷 ＋ 互信息筛选气象因子 ＋ 24×24 价格弹性矩阵",
      "rows": [
        [
          "历史负荷",
          "过去 9 天逐小时充电负荷曲线。"
        ],
        [
          "气象因子",
          "温度、辐射、风速、AQI 与天气状况经 K 近邻互信息（阈值 0.04）筛选，并结合预测日气象局天气预报。"
        ],
        [
          "电价修正",
          "在 Seq2Seq-TCN-LSTMA 输出后，按基准月与目标月各小时电价相对变化率乘以 24×24 弹性矩阵修正。"
        ]
      ],
      "sources": [
        {
          "id": "price-p6-b53",
          "label": "§5 · 输入数据类型"
        },
        {
          "id": "price-p6-b29",
          "label": "§4.2 · 弹性系数负荷修正"
        }
      ],
      "note": ""
    },
    "baselines": {
      "summary": "LSTM、LightGBM、TimesNet、TDFormer、Seq2Seq-LSTM",
      "rows": [
        [
          "对比基线（5 种）",
          "LSTM、LightGBM、TimesNet、TDFormer、Seq2Seq-LSTM。"
        ],
        [
          "调价场景效果",
          "2024 年 6 月 1 日调价日，加价格弹性矩阵后 MAE 从 1104.51 降至 448.43（降 59.4%），MAPE 从 13.23% 降至 5.47%。"
        ]
      ],
      "sources": [
        {
          "id": "price-p6-b55",
          "label": "§5.1 · 对比模型列表"
        },
        {
          "id": "price-p7-b0",
          "label": "§5.1 · 树模型与时序模型对照"
        },
        {
          "id": "price-p10-b5",
          "label": "§5.3 · 调价前后精度对比"
        }
      ],
      "note": ""
    }
  },
  "coreg": {
    "type": "conference",
    "checkedAt": "2026-12-24",
    "metric": null,
    "target": {
      "summary": "能源、气象、交通、金融（10个多变量基准）",
      "rows": [
        [
          "能源与电力",
          "Electricity（用电量）、ETTh1/h2、ETTm1/m2（变压器）、Solar（光伏）。"
        ],
        [
          "交通 / 气象 / 金融",
          "PEMS04、PEMS08（交通）、Weather（气象）、Exchange（汇率），共 10 个数据集。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SS1.p1.1",
          "label": "§4.1 · 10个数据集"
        }
      ],
      "note": ""
    },
    "history": {
      "summary": "30天 ＋ 历史库",
      "rows": [
        [
          "当前输入窗口",
          "统一固定为 720 步（小时数据即过去 30 天）。"
        ],
        [
          "双几何历史库",
          "离线构建训练集记忆库，由 TimeGeo 和 RoleGeo 两条路径独立检索 Top-K 历史未来片段。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SS1.p3.1",
          "label": "§4.1 · 输入窗口 720 步"
        },
        {
          "id": "S3.SS1.p1.1",
          "label": "§3.1 · 双检索路径框架"
        }
      ],
      "note": ""
    },
    "horizon": {
      "summary": "未来 96 / 192 / 336 / 720 步（4–30天）",
      "rows": [
        [
          "评估跨度",
          "在 96、192、336、720 四个多步预测跨度上以 MSE 与 MAE 评估（小时级对应 4 / 8 / 14 / 30 天）。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SS1.p3.1",
          "label": "§4.1 · 预测步长设置"
        }
      ],
      "note": ""
    },
    "inputs": {
      "summary": "多变量历史窗口 ＋ 冻结骨干锚点 ＋ 双检索历史后续",
      "rows": [
        [
          "骨干锚点",
          "配对预测骨干的冻结预测输出作为共享 Anchor。"
        ],
        [
          "TimeGeo 路径",
          "按目标变量的多尺度时间波形检索历史未来片段。"
        ],
        [
          "RoleGeo 路径",
          "利用训练集稳定跨变量关系与角色响应检索历史未来片段，再按 FixedMean 0.5/0.5 合并两路视图。"
        ]
      ],
      "sources": [
        {
          "id": "S3.SS1.p1.1",
          "label": "§3.1 · 锚点与双路径"
        },
        {
          "id": "S3.SS5.p1.3",
          "label": "§3.5 · FixedMean CoMerge"
        }
      ],
      "note": ""
    },
    "baselines": {
      "summary": "DLinear、iTransformer、MICN 等 7 种配对骨干（70组）",
      "rows": [
        [
          "配对骨干（7 种）",
          "DLinear、MICN、iTransformer、PatchMLP、xPatch、Amplifier、DTAF。"
        ],
        [
          "主要收益",
          "在 70 组“数据集×骨干”中，68 组降 MSE（均值 -14.06%）、全部 70 组降 MAE（均值 -10.12%）。"
        ],
        [
          "融合消融（附录 D.10）",
          "对比 GlobalScalar、ChannelGate、HorizonGate、EvidenceGate 四种学习门控，证实 FixedMean（0.5/0.5）最稳。"
        ]
      ],
      "sources": [
        {
          "id": "S4.SS1.p2.1",
          "label": "§4.1 · 7种配对骨干"
        },
        {
          "id": "S4.SS2.p2.1",
          "label": "§4.2 · 70组主结果"
        },
        {
          "id": "A4.SS10.p3.1",
          "label": "附录D.10 · 门控消融结论"
        }
      ],
      "note": ""
    }
  }
};
window.PASSAGE_EXPLAINERS = {
  "timexer": {
    "S3.SS0.SSS0.Px3.p1.2": {
      "badge": "原文难点 · 负荷分片与全局标记",
      "title": "这一段到底在讲什么？一句话：把目标曲线切片看走势，再派一个“联络员”对接外部变量",
      "tldr": "目标负荷（内生变量）需要细看每一段变化，电价/风电（外生变量）看整段大势；两者粗细不同不能硬拼，所以加一个“全局标记”当桥梁。",
      "jargon": [
        [
          "内生变量（Endogenous）",
          "就是要预测的主角——在论文里是电价/用电量，在我们研究里就是「充电站负荷」。"
        ],
        [
          "外生变量（Exogenous）",
          "帮忙预测的外部条件——在论文里是风电/电网预测，在我们研究里是「电价和日历」。"
        ],
        [
          "片段 / 时间标记（Patch Token）",
          "把连续 168 小时按每 12 小时切成 14 小段，每段保留 12 个小时的内部顺序（不是求平均），方便抓局部形状。"
        ],
        [
          "全局标记（Global Token）",
          "代表整条负荷曲线的“总联络员”：只由它去听取外部电价信息，再把影响传回 14 个负荷片段，既对齐了粒度又减少噪声。"
        ]
      ],
      "steps": [
        [
          "切分目标曲线",
          "把过去 7 天（168 小时）充电负荷切成 14 个 12 小时片段，保留细粒度走势。"
        ],
        [
          "设 1 个全局联络员",
          "额外学习 1 个全局标记代表整条负荷曲线的宏观状态。"
        ],
        [
          "分层交流不混噪",
          "片段之间用自注意力学走势；全局标记专门去对接电价等外生变量，再把信息带回给片段。"
        ]
      ],
      "ours": "我们直接用这一机制读取充电站最近 7 天的负荷与电价，随后把输出接上“18 条同钟点历史”和“7 条同工况电价历史”。"
    },
    "S3.SS0.SSS0.Px6.p1.1": {
      "badge": "原文难点 · 接入外部变量",
      "title": "怎么把外部变量（电价/气象）接进负荷预测？用“交叉注意力”按需取用",
      "tldr": "不是把外生变量和负荷逐小时粗暴拼接，而是让负荷的“全局标记”主动去询问每条外生序列，挑出真正有用的信号。",
      "jargon": [
        [
          "查询（Query）",
          "带着“我现在负荷走势如何”去提问的角色——这里就是内生负荷的全局标记。"
        ],
        [
          "键和值（Key / Value）",
          "被查询的外部资料库——这里就是整条电价、日历或气象外生序列。"
        ],
        [
          "变量级标记（Variate Token）",
          "一条外部变量整体压缩成一个表示单元，不怕个别时间点缺测或频率不一致。"
        ]
      ],
      "steps": [
        [
          "外生变量整体编码",
          "把电价、日历等每条辅助序列各自编码成 1 个整体向量。"
        ],
        [
          "全局标记发起查询",
          "交叉注意力自动算出：当前预测中，哪条外生信号更重要、该给多大权重。"
        ],
        [
          "汇入负荷主干",
          "将筛出的外生信息叠加回全局标记，再传给负荷的时间片段共同预测未来。"
        ]
      ],
      "ours": "这一步让 TimeXer 在编码最近一周曲线时，就已经把电价变化和负荷走势联动起来。"
    }
  },
  "lstnet": {
    "S3.SS4.p1.1": {
      "badge": "原文难点 · 跨周期跳跃连接",
      "title": "为什么普通循环网络记不住昨天同一时间？因为中间隔了 24 步，信息传着传着就淡了",
      "tldr": "LSTNet 在相邻两天的同一钟点之间架了一座“直达桥”，让预测今天 12 点时能直接拉取昨天 12 点的状态。",
      "jargon": [
        [
          "梯度消失（Gradient Vanishing）",
          "模型一步步往前传记忆时，隔了 24 小时信号就衰减了，很难学到“每天 12 点都忙”。"
        ],
        [
          "同一相位（Same Phase）",
          "每天或每周里的同一个位置，比如每天的 12:00 互为同相位。"
        ],
        [
          "跳跃连接（Recurrent-skip）",
          "不按 1 小时一步步走，而是直接跨过 24 小时把昨天 12 点连到今天 12 点。"
        ]
      ],
      "steps": [
        [
          "短期分支看刚过去几小时",
          "普通 CNN+GRU 抓住最近几小时的连续起伏。"
        ],
        [
          "跳跃分支直连同钟点",
          "按周期 p=24 小时直接把前几天同一钟点的状态串起来。"
        ],
        [
          "两路合并预测",
          "同时具备“近期惯性”和“每天定时重复”两种记忆。"
        ]
      ],
      "ours": "我们借用“近期 + 同钟点互补”的思想，更进一步把前 7 天每天同一钟点的原始负荷与当时电价直接列出来交给模型。"
    }
  },
  "sparse": {
    "sparse-p3-b6": {
      "badge": "原文难点 · 跨周期稀疏预测",
      "title": "不到 1000 个参数也能准？核心是“先把每天同一钟点拆成单独一列”",
      "tldr": "把一整条长曲线按 24 小时拆成 24 条“只看每天同一钟点”的短序列，去掉日内剧烈起伏后，跨天趋势变得非常简单。",
      "jargon": [
        [
          "下采样拆列（Downsample）",
          "不是丢数据，而是把第 1 天 12 点、第 2 天 12 点……单独挑出来排成一列，共 24 列。"
        ],
        [
          "参数共享（Shared Parameters）",
          "24 个钟点共用同一个极小的线性映射，参数极少却不易过拟合。"
        ],
        [
          "上采样拼回（Upsample）",
          "每列预测完未来几天该钟点的值后，再按小时顺序插回完整曲线。"
        ]
      ],
      "steps": [
        [
          "按 24 小时分列",
          "过去 30 天（720 小时）拆成 24 条长度为 30 的同钟点序列。"
        ],
        [
          "共享小模型预测",
          "用同一组轻量参数预测每条序列未来几天的走势。"
        ],
        [
          "拼回完整逐小时曲线",
          "把各钟点预测重新交错排回连续时间轴。"
        ]
      ],
      "ours": "SparseTSF 证明“显式按钟点组织历史”本身极其有效；我们保留同钟点对齐，并额外附上电价条件和跨钟点电价路径来应对调价。"
    }
  },
  "amara": {
    "amara-p5-b7": {
      "badge": "原文要点 · 同星期持续性基线",
      "title": "公共充电站预测中，一个极简却很难打败的思路：翻看过去 9 个同星期同时刻",
      "tldr": "充电站工作日与周末差别大，直接回看过去 9 周的同一星期、同一时刻（比如过去 9 个周二 12 点），就能大致圈出负荷范围。",
      "jargon": [
        [
          "持续性基线（Persistence Model）",
          "不训练复杂模型，直接拿历史同类时刻的实测值当参考的强对照方法。"
        ],
        [
          "经验分位数（Empirical Quantile）",
          "把过去 9 个负荷值从小到大排好，取中间（50%）或偏高（90%）位置的值作为预测。"
        ]
      ],
      "steps": [
        [
          "找同星期同时刻",
          "预测周二 12 点，就找过去 9 周的周二 12 点。"
        ],
        [
          "统计历史分布",
          "按数值大小整理这 9 条真实负荷。"
        ],
        [
          "得到稳健参考",
          "在 Palo Alto 真实充电站上构成强基线。"
        ]
      ],
      "ours": "因为近 7 天里只有 1 个上周二，我们沿同一思路往前补齐前 2–12 周同星期同小时（共 11 条），但保留每条原始负荷和价格交给网络学习。"
    }
  },
  "tft": {
    "S1.F1": {
      "badge": "原文要点 · 三类输入角色划分",
      "title": "多步预测前先把变量分清三堆：哪些只能事后知道，哪些提前就能知道",
      "tldr": "不能把所有特征混为一谈——明天的真实负荷猜不到，但明天星期几、几点、电价表早就公布了，应该作为“未来已知输入”直接送进预测解码端。",
      "jargon": [
        [
          "静态协变量（Static Covariates）",
          "不随时间变的固有信息，如站点编号、装机容量。"
        ],
        [
          "过去观测输入（Past-observed）",
          "只有发生后才知道的历史数据，如过去几天的真实充电负荷。"
        ],
        [
          "未来已知输入（Apriori-known Future）",
          "起报前就确定的未来信息，如明天的日历、节假日和已公布的分时价表。"
        ]
      ],
      "steps": [
        [
          "明确时间分界线",
          "起报时刻左侧放历史观测，右侧只放确实提前已知的条件。"
        ],
        [
          "分角色编码融合",
          "历史端提取走势，未来端注入已知日历与外部排期。"
        ],
        [
          "一次输出多步预测",
          "结合两边信息直接输出未来 24 小时预测。"
        ]
      ],
      "ours": "我们借用这套划分，将目标小时的星期、钟点、已公布电价与日内价差作为未来已知条件，同时驱动预测和电价工况检索。"
    }
  },
  "gna": {
    "S3.SS1.p1.2": {
      "badge": "原文难点 · 检索的因果可用性",
      "title": "公式 s+H ≤ t 想说什么？一句话：去历史里抄作业时，只能抄“结果已经考完出分”的",
      "tldr": "用历史相似片段辅助预测时，那段历史对应的“后续走势”必须在起报时刻 t 之前已经完整发生，否则就会把未来信息偷渡进模型。",
      "jargon": [
        [
          "起报时刻 t",
          "生成预测的当前时间点，在我们的任务里是每天 00:00。"
        ],
        [
          "s+H ≤ t",
          "历史片段 s 后面紧跟的 H 步结果，必须在 t 之前全部观测结束。"
        ],
        [
          "s ≤ t−L",
          "历史片段的回看窗口也不与当前正在看的窗口重叠，保证检索独立干净。"
        ]
      ],
      "steps": [
        [
          "冻结起报边界 t",
          "确定每天 00:00 起报时真正拿得到的数据集合。"
        ],
        [
          "过滤未完结记录",
          "任何在 t 之后才结束或结算的数据一律排除出历史库。"
        ],
        [
          "随时间滚动扩容",
          "到了第二天起报，新结算的数据才合法进入历史库。"
        ]
      ],
      "ours": "在充电订单场景下，跨午夜未完成的订单在 00:00 时最终电量未知，因此我们严格只用“结束且已结算 ≤ 起报时刻”的订单重建历史。"
    }
  },
  "xmatch": {
    "S3.SS2.p1.1": {
      "badge": "原文难点 · 原型树与条件匹配",
      "title": "这一段的核心思路：不要只靠模型硬算“电价怎么影响负荷”，而是直接去历史里找相同条件的对应结果",
      "tldr": "现实中外部条件（如电价/天气）和目标负荷的关系是非线性的，但“某种外部条件”往往反复对应少数几种负荷形态；把这些配对存起来，预测时直接按未来条件查表匹配。",
      "jargon": [
        [
          "对齐的局部模式（Aligned Local Patterns）",
          "历史上同一时段里，“外部条件长什么样”与“当时负荷长什么样”的一对配对记录。"
        ],
        [
          "原型树（ProtoTree）",
          "把这些配对分层整理成的检索索引：条件越具体，就往树更深层找更精确的匹配。"
        ],
        [
          "关联记忆（Association Memory）",
          "可反复查询的历史经验库，遇到新工况时直接调出历史类似条件下的响应。"
        ]
      ],
      "steps": [
        [
          "收集历史配对",
          "整理过去每段外部条件和当时实际目标曲线的对应关系。"
        ],
        [
          "用未来条件做匹配",
          "看到明天的外部条件，去库里找历史最相似的外部条件片段。"
        ],
        [
          "借历史响应增强预测",
          "把找到的历史目标表现作为强参考，送给骨干模型融合输出。"
        ]
      ],
      "ours": "我们将 XMatch 的通用原型树检索落地为充电站直白规则：用“相同电价档位 ＋ 相近入段位置”跨钟点检索旧低谷，解决调价后旧中午失配的问题。"
    }
  },
  "price": {
    "price-p6-b1": {
      "badge": "原文要点 · 24×24 价格弹性矩阵",
      "title": "为什么要用“24×24 价格弹性矩阵 ＋ 岭回归”？因为某小时调价不仅影响本小时，还会把车赶去别的时段",
      "tldr": "中午降价时，不仅中午充电量会飙升，原本打算晚上充的车也可能提前到中午——所以要建一张 24×24 的跨时段影响表，用岭回归防止各小时电价高度共线导致系数发散。",
      "jargon": [
        [
          "24×24 价格弹性矩阵 Q",
          "第 h 行、第 j 列记录“j 点电价涨跌 1%，会引起 h 点充电负荷增减百分之几”，既含本时段自弹性，也含跨时段移峰互弹性。"
        ],
        [
          "对数一阶差分 ΔlnP / ΔlnE",
          "取相邻两天同一小时的对数差，近似代表“今天比昨天涨跌了百分之几”，剔除长期趋势。"
        ],
        [
          "岭回归（Ridge Regression）",
          "分时电价各个小时往往同步变动（多重共线性强），加 L2 正则项 λI 让估计出的弹性系数更稳健。"
        ]
      ],
      "steps": [
        [
          "算日际变化率",
          "用连续两天的负荷和电价对数差，得到各小时变化率并加入工作日哑变量。"
        ],
        [
          "岭回归估 24×24 系数",
          "对每个小时 h 回归 24 个小时的电价变化，得到完整跨时段弹性矩阵 Q。"
        ],
        [
          "还原回原始量纲",
          "除以电价差分标准差还原系数，用于调价后的负荷修正。"
        ]
      ],
      "ours": "该文在“预测之后”靠 24×24 弹性矩阵做线性比例修正；我们则在“预测之前”直接按电价档位和入段位置跨钟点检索旧低谷真实负荷，两者是价格进入预测链路的两种不同范式。"
    },
    "price-p6-b29": {
      "badge": "原文要点 · 输出端负荷修正",
      "title": "拿到弹性矩阵后怎么改预测结果？算出每个小时的修正系数，直接乘在基线预测上",
      "tldr": "先让 Seq2Seq-TCN-LSTMA 不看新价表输出一套“基线预测”，再把新旧两月各小时电价变化率按弹性矩阵加权求和，乘到基线负荷上完成调价修正。",
      "jargon": [
        [
          "电价相对变化率 δ_j",
          "(目标月 j 点电价 − 基准月 j 点电价) / 基准月 j 点电价。"
        ],
        [
          "修正因子 φ_h",
          "1 ＋ Σ Q_{h,j} · δ_j：若结果是 1.35，就把基线模型预测的 h 点负荷直接调高 35%。"
        ],
        [
          "输出端后修正",
          "神经网络主干本身不检索同工况历史，而是在预测完成后按公式乘系数缩放。"
        ]
      ],
      "steps": [
        [
          "神经网络先给基线预测 y_h",
          "用过去 9 天负荷和筛选后的气象因子预测未来 24 小时基础负荷。"
        ],
        [
          "按新旧价表算电价变动 δ_j",
          "对比调价当月与基准月 24 个小时的电价相对变化率。"
        ],
        [
          "乘修正因子得最终负荷 y′_h",
          "在 2024 年 6 月 1 日调价测试日上，把 MAE 从 1104.51 降到 448.43（降 59.4%）。"
        ]
      ],
      "ours": "对比这种事后乘比例修正，我们的双坐标方法直接把旧低谷（如旧 23:00）的真实负荷形态调出来当起点，更适合分时价档结构大幅翻转的场景。"
    }
  },
  "coreg": {
    "S3.SS1.p1.1": {
      "badge": "原文要点 · 双检索几何框架",
      "title": "为什么要分两条独立的检索路径？因为“长得像的历史”有两种完全不同的含义",
      "tldr": "一种是按自身时间形状找历史（TimeGeo），另一种是按系统所处状态/角色找历史（RoleGeo）；两条路硬塞进同一个相似度公式会互相打架，分开检索再合并效果最好。",
      "jargon": [
        [
          "TimeGeo（时间几何路径）",
          "按目标变量自身的多尺度时间走势，去历史库找波形最像的片段。"
        ],
        [
          "RoleGeo（角色几何路径）",
          "看目标变量在多变量系统里的动态角色和关联状态，去历史库找状态最像的片段。"
        ],
        [
          "共享锚点（Anchor Forecaster）",
          "先由配对的骨干预测模型给出一个基础预测，两条检索路径都在这个基准上结合检索证据形成两套完整视图。"
        ]
      ],
      "steps": [
        [
          "配对骨干先给基础锚点",
          "冻结的预测骨干先输出一份基础预测作为起点。"
        ],
        [
          "两条几何各自独立检索",
          "TimeGeo 查时间走势相似的历史，RoleGeo 查系统状态相似的历史，互不干扰。"
        ],
        [
          "两路独立读出后再合并",
          "两条路径各自形成完整预测视图 Y_T 和 Y_R，最后对称平均得到最终输出。"
        ]
      ],
      "ours": "我们的“时钟作息路径 ＋ 电价工况路径”正对应这种双路径互补结构；区别在于电价路径使用未来已知分时价档检索，并改用同工况历史均值作独立锚点，避免调价日被旧时钟骨干拉偏。"
    },
    "A4.SS10.p1.1": {
      "badge": "原文要点 · 为什么 0.5/0.5 固定融合胜过复杂门控",
      "title": "不用神经网络动态学权重，直接 0.5/0.5 固定平均不会太简单吗？ICLR 2027 实证：恰恰更稳！",
      "tldr": "CoReG 附录 D.10 专门对比了 4 种可学习门控（全局标量、分通道门、分步长门、按检索证据动态打分门），发现在 4 种骨干上都没有稳定收益，反倒是零参数的 0.5/0.5 固定平均最轻、最稳。",
      "jargon": [
        [
          "FixedMean CoMerge（η = 0.5）",
          "两路视图直接等权相加：Ŷ = 0.5 Y_T ＋ 0.5 Y_R，不增加任何门控参数。"
        ],
        [
          "EvidenceGate（动态证据门控）",
          "根据每个样本的检索匹配质量，用小网络动态预测融合权重——实测在全部 4 种骨干上均无额外平均误差降低。"
        ]
      ],
      "steps": [
        [
          "先让两路各自具备完整预测力",
          "两条路径单独跑都有效，合在一起误差最稳。"
        ],
        [
          "严格消融 4 种学习门控",
          "固定骨干和检索，只换融合方式，测试多种动态加权规则。"
        ],
        [
          "锁定 FixedMean 0.5/0.5",
          "复杂门控容易在不同场景左右摇摆，无参 0.5/0.5 是最稳健的默认融合。"
        ]
      ],
      "ours": "这与我们在充电站调价数据上的消融结果高度一致：我们测试的可学习门控（Dual_LearnedGate）在 8 月 MAE 反而变差，固定 0.5/0.5 融合加残差修正（Dual_NoGate）表现更稳。"
    }
  }
};
window.SENTENCE_HIGHLIGHTS = {
  "timexer": {
    "S3.SS0.SSS0.Px3.p1.2": {
      "en": [
        "Concretely, the endogenous series is split into non-overlapping patches, and each patch is projected to a temporal token.",
        "To address this, we introduce a learnable global token for each endogenous variable that serves as the macroscopic representation to interact with exogenous variables."
      ],
      "zh": [
        "具体来说，将内生序列切分为互不重叠的片段，再将每个片段投影为一个时间标记。",
        "为解决这个问题，我们为每个内生变量引入一个可学习的全局标记，用它作为宏观表示，与外生变量进行交互。"
      ]
    },
    "S3.SS0.SSS0.Px6.p1.1": {
      "en": [
        "Since the exogenous variables are embedded into variate-level tokens, we use the learned global token of the endogenous variable to aggregate information from exogenous variables."
      ],
      "zh": [
        "由于外生变量被嵌入为变量级标记，我们使用内生变量的可学习全局标记，汇集来自外生变量的信息。"
      ]
    }
  },
  "lstnet": {
    "S3.SS4.p1.1": {
      "en": [
        "a classical trick in the seasonal forecasting model is to leverage the records at",
        "o’clock in historical days, besides the most recent records.",
        "Specifically, skip-links are added between the current hidden cell and the hidden cells in the same phase in adjacent periods."
      ],
      "zh": [
        "若要预测今天t点的用电量，季节性预测模型中的一个经典做法是：除了最近的记录，也利用过去各天t点的记录。",
        "具体来说，在当前隐藏单元与相邻周期中处于同一相位的隐藏单元之间加入跳跃连接。"
      ]
    }
  },
  "sparse": {
    "sparse-p3-b6": {
      "en": [
        "the first step is to downsample the original series into w subsequences of length n = ⌊L/w⌋. A model with shared parameters is then applied to these subsequences for prediction."
      ],
      "zh": [
        "首先将原序列下采样为w条子序列，每条长度为n＝⌊L/w⌋。随后，用一个参数共享的模型对这些子序列进行预测。"
      ]
    }
  },
  "amara": {
    "amara-p5-b7": {
      "en": [
        "This simple model uses the last 9 observations of the same weekday and time of day and calculates an empirical quantile for each level."
      ],
      "zh": [
        "这个简单模型使用过去9个同星期、同一时刻的观测，并为每一个分位数水平计算相应的经验分位数。"
      ]
    }
  },
  "tft": {
    "S1.F1": {
      "en": [
        "static covariates, past-observed and apriori-known future time-dependent inputs."
      ],
      "zh": [
        "输入包括静态协变量、过去已观测的时变输入，以及可以预先知道的未来时变输入。"
      ]
    }
  },
  "gna": {
    "S3.SS1.p1.2": {
      "en": [
        "so it has been fully observed at the forecast origin",
        "a training query retrieves only earlier training windows, and at test time the bank grows as new futures are observed, without retraining"
      ],
      "zh": [
        "历史窗口的未来部分在s＋H≤t时结束，因此到起报时刻已经被完整观测",
        "训练查询只检索更早的训练窗口；测试时，随着新的未来结果被观测到，历史库会逐步扩大，而不需要重新训练"
      ]
    }
  },
  "xmatch": {
    "S3.SS2.p1.1": {
      "en": [
        "extract aligned local patterns from the training set, assign discrete pattern labels, and hierarchically aggregate the observed correspondences between exogenous and endogenous patterns into a ProtoTree."
      ],
      "zh": [
        "从训练集中提取对齐的局部模式，为这些模式分配离散标签，并将观测到的外生模式与内生模式之间的对应关系，分层汇总到一棵ProtoTree中。"
      ]
    }
  },
  "price": {
    "price-p6-b1": {
      "en": [
        "To accurately characterize the cross-effects of charging load across different hours, this paper constructs a complete 24 × 24 elasticity matrix and uses ridge regression."
      ],
      "zh": [
        "为准确表征充电负荷在不同小时之间的跨时段影响，本文构建了一个完整的24×24价格弹性矩阵，并采用岭回归进行估计。"
      ]
    },
    "price-p6-b29": {
      "en": [
        "The estimated elasticity coefficients are used to quantify the expected impact of electricity price changes on load and to adjust the original forecast values accordingly."
      ],
      "zh": [
        "利用估计得到的弹性系数定量衡量电价变化对充电负荷的预期影响，并据此对原始预测值进行修正。"
      ]
    }
  },
  "coreg": {
    "S3.SS1.p1.1": {
      "en": [
        "CoReG therefore constructs two predictive retrieval geometries, TimeGeo and RoleGeo, and attaches their retrieval evidence to a paired backbone.",
        "the framework contains a shared Anchor forecast, two independent retrieval paths, and a final symmetric merger."
      ],
      "zh": [
        "因此，CoReG构建了两条互补的检索几何——TimeGeo与RoleGeo，并将它们的检索证据接入配对骨干模型。",
        "整个框架包含一个共享的Anchor基础预测、两条独立检索路径，以及最终的对称融合模块。"
      ]
    },
    "A4.SS10.p1.1": {
      "en": [
        "FixedMean provides a reasonable, lightweight, and stable default rule for merging the two prediction views.",
        "combines them as"
      ],
      "zh": [
        "FixedMean为合并两个预测视图提供了一种合理、轻量且稳定的默认规则。",
        "并按Ŷ = 0.5 Y_T + 0.5 Y_R进行合并。"
      ]
    }
  }
};
