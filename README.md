# 送领导升迁祝福 H5

这是一个从零搭建的移动端单页 H5 原型，面向“送领导升迁祝贺”场景，风格偏商务纪念页，可直接本地打开预览，也适合作为后续迁移到 MAKA/人人秀 的结构底稿。

## 文件说明

- `index.html`：页面骨架，包含封面、关键词、时间轴、致谢信、签名墙、收尾祝福。
- `styles.css`：深蓝 / 墨绿 / 金色的视觉系统、移动端适配与轻动效。
- `content.js`：页面文案与素材入口，后续替换内容主要改这个文件。
- `script.js`：根据 `content.js` 渲染页面内容，自动生成时间轴、签名墙和素材占位。
- `docs/maka-adaptation.md`：MAKA/人人秀 录入建议、素材清单与映射说明。

## 本地预览

直接用浏览器打开 [index.html](/D:/博一第二学期/codexchuangzuo/index.html) 即可。

如果后续要换成真实素材，优先修改 [content.js](/D:/博一第二学期/codexchuangzuo/content.js) 里的以下字段：

- `cover.coverImage`
- `timeline[].image`
- `closing.qrImage`
- `keywords`
- `letter`
- `signatures`

## 设计取向

- 正式、克制、纪念感优先，不走甜感和互动玩法。
- 页面尽量不依赖复杂特效，方便迁移到模板平台。
- 默认使用文字签名墙，降低素材收集成本。
- 全站无外部依赖，首屏只有文字与 CSS 质感背景，便于控制加载速度。
