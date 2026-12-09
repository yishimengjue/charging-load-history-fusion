# 方法与数据说明

更新：2026-12-09。

## 网页内容

本网站介绍充电负荷预测的方法设计、输入字段和数据格式，不提供在线预测服务。方法页将历史负荷与面向用户的充电报价放在同一预测流程中；历史负荷输入已有实验基础，价格条件融合与修正尚未完成训练验证。网页不展示企业实测数据或企业预测收益。

## 输入与预测

- 近期输入为过去168小时负荷，真实零值保留，缺测单独标记。
- 历史记录按目标小时对齐：近7天的7个同小时记录，以及前2至12周的11个同星期、同小时记录。历史负荷对照采用目标时刻与错开12小时时刻的配对观测规则。
- 有记录与全空记录共用预测器，监督权重分别为95%与5%；推理时将负值投影为0。
- 价格指充电站向用户公布的电费与服务费，不是站点购电成本。历史负荷与当时报价配对，目标时段报价和价差作为条件输入。
- 预测输入仅使用起报时已经可得的记录、报价版本及天气预报。
- 输出为未来24个小时位置的负荷预测。企业采用小时平均功率或15分钟平均功率时，按对应计量定义重新构造目标、训练和评价。

## 数据格式

数据页所有CSV记录均为虚构格式示例。时间示例采用UTC+08:00，功率单位为kW，电量单位为kWh，报价单位为元/kWh。零负荷与缺测分别记录；报价保留发布时间、生效区间和版本号。建议提供2至3个站点、连续12个月以上的负荷与报价，可先用1至3个月样例核对字段。

## 参考文献

1. Lai et al. (2018). Modeling Long- and Short-Term Temporal Patterns with Deep Neural Networks. SIGIR. https://arxiv.org/abs/1703.07015
2. Wang et al. (2024). TimeXer: Empowering Transformers for Time Series Forecasting with Exogenous Variables. NeurIPS. https://arxiv.org/abs/2402.19072
3. Lim et al. (2021). Temporal Fusion Transformers for interpretable multi-horizon time series forecasting. International Journal of Forecasting. https://doi.org/10.1016/j.ijforecast.2021.03.012
