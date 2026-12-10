# 充电负荷预测：研究方案与数据说明

公开地址：https://yishimengjue.github.io/charging-load-history-fusion/project-brief/

更新：2026-12-10。三页静态网页，白蓝配色，适合研究沟通与数据申请。

- index.html：历史负荷预测与价格信息研究两个并列维度。
- methods.html：先并列介绍TimeXer、LightGBM、未来价格协变量模型、调价响应方法，再展示公开成果与价格研究设计。
- data.html：充电实测负荷、报价版本、可比站点与运行关联字段。
- sources.md：结果定义、方法依据与36篇文献。
- styles.css：桌面与移动端样式。
- tests/site.test.cjs：结构、链接与公开内容检查。

运行验证：`node --test tests/site.test.cjs`。

GitHub Pages从main分支根目录发布，本目录与根目录论文网站独立。页面不含企业原始数据、企业统计、用户标识或PPT附件。保留的旧SVG资源不再用于当前方法展示。
