# CLAUDE.md

> 项目指令，Claude 每次对话启动时读取。

---

## 学习笔记规则

每次 Q&A 结束后（用户问题已解决或切换新话题时），将本次学到的新知识点追加到项目根目录的 `learn.md` 文件中。

**格式要求：**
- 按日期倒序，使用 `## YYYY-MM-DD | 主题` 标题
- 内容用表格、代码块、要点列表组织
- 侧重"为什么"和"怎么用"，而非流水账
- 不要重复已有主题

**已有主题（避免重复）：**
- Pinia 状态管理（State/Getters/Actions）
- 图片 CDN 踩坑（Unsplash → Picsum）
- amfe-flexible + postcss-pxtorem 移动端适配
- SCSS 全局变量/mixin 配置
- Vue Router 4 路由配置
- Vant 4 Tabbar 组件
- CSS 技巧（搜索栏、细线、图标穿透）
- 零依赖图标方案（Emoji）
- 组件抽取原则

---

## 项目技术栈

| 技术 | 版本 |
|------|------|
| Vue | ^3.2.13 |
| Vue Router | 4 |
| Pinia | ^3.0.4 |
| Vant | ^4.9.24 |
| Element Plus | ^2.14.1 |
| Sass | ^1.100.0 |
| postcss-pxtorem | 5.1.1 |
| amfe-flexible | ^2.2.1 |

## 项目约定

- 样式单位用 px，构建时自动转为 rem（rootValue: 37.5）
- SCSS 全局变量在 `src/styles/variables.scss`，全局 mixin 在 `src/styles/mixins.scss`
- 组件使用 Options API + `<script setup>` 混合模式
- 路由 name 统一小写
- 组件 name 使用 PascalCase
