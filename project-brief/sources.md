# 方法与文献依据

更新：2026-12-10。

## 网站范围

公开页面只介绍研究方法、公开实验和通用数据需求，不展示企业数据或企业收益。历史负荷融合已有公开实验；价格预测、用户响应与定价比较为研究方案。

## 已有结果

OP 2022年1—3月，近期168小时模型MAE 4.938161 kW，增加近7天同小时记录为4.633271 kW，再增加前2—12周同星期同小时记录为4.565178 kW。三种子MAE均值，相对降幅6.17%与7.55%，18,469个有真值目标。目标为小时边界前300秒内最后一条合格功率记录，不是小时区间平均功率。企业平均功率任务需要原生计量和重训。

## 研究设计

TimeXer与LightGBM比较历史负荷预测。TFT/TiDE及Chronos-2用于未来已知报价的模型对照。2×2消融区分历史组织与价格信息的收益。用户响应采用事件研究、双重差分和有可选站点支持的选择模型。定价仅在有数据支持的范围内进行情景比较，再由企业批准试验。

预测输入使用起报时已知的价格版本，事后结算均价不替代事前报价。预测重要性不是价格因果效应。低价可能导致负荷集中，平台增长可能包含站点或平台迁移。

## 文献清单

检索2020—2026，截至2026-12-10，共36篇去重文献。21篇价格/行为/定价，15篇预测与因果方法；均核验摘要和书目信息，部分补查正文。工作论文保持其身份，不将仿真结果当企业收益。

- **[P01] Impact of Charging Price Subsidies on the Charging Behavior of Heterogeneous Electric Vehicle Drivers: Evidence from Beijing** (2026). Journal of the Association of Environmental and Resource Economists. https://doi.org/10.1086/739399
- **[P02] The Impact of Dynamic Prices on Electric Vehicle Public Charging Demand: Evidence from a Nationwide Natural Field Experiment** (2025). NBER Working Paper 34600. https://doi.org/10.3386/w34600
- **[P03] Learning and optimizing charging behavior at PEV charging stations: Randomized pricing experiments, and joint power and price optimization** (2023). Applied Energy. https://doi.org/10.1016/j.apenergy.2023.121862
- **[P04] Impact of incentives for greener battery electric vehicle charging – A field experiment** (2022). Energy Policy. https://doi.org/10.1016/j.enpol.2021.112752
- **[P05] I’d like to move it! The effect of consumption rivalry on demand estimation: Evidence from the EV public charging market** (2024). Journal of Environmental Economics and Management. https://doi.org/10.1016/j.jeem.2024.102929
- **[P06] User preferences for EV charging, pricing schemes, and charging infrastructure** (2022). Transportation Research Part A: Policy and Practice. https://doi.org/10.1016/j.tra.2022.08.013
- **[P07] Preferences for public electric vehicle charging infrastructure locations: A discrete choice analysis** (2024). Transport Policy. https://doi.org/10.1016/j.tranpol.2024.02.004
- **[P08] Modeling EV charging behavior with hybrid choice models** (2026). Transportation Research Part A: Policy and Practice. https://doi.org/10.1016/j.tra.2025.104750
- **[P09] Uncertainty of available range in explaining the charging choice behavior of BEV users** (2023). Transportation Research Part A: Policy and Practice. https://doi.org/10.1016/j.tra.2023.103624
- **[P10] Willingness to delay charging of electric vehicles** (2022). Research in Transportation Economics. https://doi.org/10.1016/j.retrec.2021.101177
- **[P11] Sustainable Electric Vehicle Charging using Adaptive Pricing** (2020). Production and Operations Management. https://doi.org/10.1111/poms.13179
- **[P12] Dynamic pricing for fast charging stations with deep reinforcement learning** (2023). Applied Energy. https://doi.org/10.1016/j.apenergy.2023.121334
- **[P13] EV smart charging: How tariff selection influences grid stress and carbon reduction** (2023). Applied Energy. https://doi.org/10.1016/j.apenergy.2023.121482
- **[P14] A hybrid attention-based Seq2Seq framework for EV charging load forecasting integrating meteorological factors and price elasticity** (2026). Applied Energy. https://doi.org/10.1016/j.apenergy.2026.128421
- **[P15] Impact of time-of-use tariff policies on electric vehicle charging behavior and power system operation in Beijing** (2026). Energy Economics. https://doi.org/10.1016/j.eneco.2026.109291
- **[P16] Leveraging User Preferences to Develop Profitable Business Models for Electric Vehicle Charging** (2021). World Electric Vehicle Journal. https://doi.org/10.3390/wevj12020060
- **[P17] Do electric vehicle charging policies shape driver behavior? Field evidence from a large university charging network** (2025). TechRxiv. https://doi.org/10.36227/techrxiv.176413451.12222514/v1
- **[P18] Accounting for BEV Users’ Risk Attitudes and Charging Inertia in En Route Charging Choice Behavior** (2024). Journal of Advanced Transportation. https://doi.org/10.1155/2024/9926334
- **[P19] Financial and symbolic incentives promote ‘green’ charging choices** (2020). Transportation Research Part F: Traffic Psychology and Behaviour. https://doi.org/10.1016/j.trf.2020.01.002
- **[P20] Efficient Online Scheduling of Electric Vehicle Charging Using a Service-Price Menu** (2021). 2021 International Conference on Smart Energy Systems and Technologies (SEST). https://doi.org/10.1109/sest50973.2021.9543430
- **[P21] Consumer Preferences for Electric Vehicle Charging Services: Evidence from NIO’s ‘Worry Free Plan’** (2020). SSRN. https://doi.org/10.2139/ssrn.3647236
- **[F01] TimeXer: Empowering Transformers for Time Series Forecasting with Exogenous Variables** (2024). NeurIPS 2024. https://arxiv.org/abs/2402.19072
- **[F02] Temporal Fusion Transformers for Interpretable Multi-horizon Time Series Forecasting** (2021). International Journal of Forecasting 37(4):1748-1764. https://arxiv.org/abs/1912.09363
- **[F03] A Time Series is Worth 64 Words: Long-term Forecasting with Transformers** (2023). ICLR 2023. https://arxiv.org/abs/2211.14730
- **[F04] iTransformer: Inverted Transformers Are Effective for Time Series Forecasting** (2024). ICLR 2024. https://arxiv.org/abs/2310.06625
- **[F05] TimeMixer: Decomposable Multiscale Mixing for Time Series Forecasting** (2024). ICLR 2024. https://arxiv.org/abs/2405.14616
- **[F06] TimesNet: Temporal 2D-Variation Modeling for General Time Series Analysis** (2023). ICLR 2023. https://arxiv.org/abs/2210.02186
- **[F07] Long-term Forecasting with TiDE: Time-series Dense Encoder** (2023). arXiv:2304.08424 (verified preprint; formal venue not independently checked). https://arxiv.org/abs/2304.08424
- **[F08] Are Transformers Effective for Time Series Forecasting?** (2023). AAAI 2023. https://arxiv.org/abs/2205.13504
- **[F09] N-HiTS: Neural Hierarchical Interpolation for Time Series Forecasting** (2023). AAAI 2023. https://arxiv.org/abs/2201.12886
- **[F10] Chronos: Learning the Language of Time Series** (2024). arXiv:2403.07815 (verified preprint; formal venue not independently checked). https://arxiv.org/abs/2403.07815
- **[F11] Causal Transformer for Estimating Counterfactual Outcomes** (2022). ICML 2022, PMLR 162. https://arxiv.org/abs/2204.07258
- **[F12] Towards optimal doubly robust estimation of heterogeneous causal effects** (2023). Electronic Journal of Statistics 17(2). https://arxiv.org/abs/2004.14497
- **[F13] Conformal prediction for time series** (2023). IEEE Transactions on Pattern Analysis and Machine Intelligence 45(10). https://arxiv.org/abs/2010.09107
- **[F14] TimeMixer++: A General Time Series Pattern Machine for Universal Predictive Analysis** (2025). ICLR 2025. https://arxiv.org/abs/2410.16032
- **[F15] Chronos-2: From Univariate to Universal Forecasting** (2025). arXiv:2510.15821 (preprint). https://arxiv.org/abs/2510.15821
