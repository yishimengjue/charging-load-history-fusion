# 充电负荷预测：研究方案与数据说明

三页静态网站：解决对象、方案与方法、数据需求。

公开地址：https://yishimengjue.github.io/charging-load-history-fusion/project-brief/

## 页面与资源

- `index.html`：未来24小时充电负荷预测的任务与用途。
- `methods.html`：近期负荷、同小时历史和用户报价的融合设计及示例。
- `data.html`：所需跨度、频率、字段和三组虚构CSV样表。
- `figures/method-pipeline.svg`：数据输入、时间对齐、信息表示、融合预测、负荷输出。
- `sources.md`：方法状态、数据口径与文献。
- `styles.css`：白蓝配色与移动端布局。

HTML使用UTF-8，无外部字体或脚本依赖。网站不包含企业原始数据；CSV样表为虚构记录。

## 验证与发布

运行 `node --test tests/site.test.cjs` 检查公开内容、导航、链接与页面结构。

GitHub Pages从main分支根目录发布，本网站位于 `project-brief/`，与根目录论文网站独立。发布仅包含上述页面和资源、此README以及静态测试；本地证据归档、旧图、旧脚本与截图不发布。
