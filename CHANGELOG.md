# XinCarve Website · Changelog

本文件只记录**网站代码**的版本。完整项目流水（域名、注册商、品牌调研、素材整理等）见工作区 `.workbuddy/memory/CHANGELOG.md`。

---

## v1.0 · 2026-12-04 · 整站首次发布（Initial release）

**首版内容**
- `index.html`：单页站结构
  - Hero（品牌标语 + 惠安世界石雕之都背书 + 信任数据）
  - 产品中心：3 分类筛选 + 12 产品卡片 + 规格弹窗（参数表 + 多图切换）
  - Why Us（4 卖点）/ About（品牌故事）/ CTA 询价条
  - 联系询盘：表单（姓名/邮箱/公司/国家/产品/数量/留言）+ FAQ + 联系信息
  - WhatsApp 浮窗、页脚
- `css/style.css`：深蓝 (#0a2540) + 琥珀 (#f59e0b) B2B 设计系统，响应式（1020/860/560 断点）
- `data.js`：品牌 / 3 分类 / 12 产品 / 全部参数 / 图片映射 / config 配置（内联，改一处全站生效）
- `app.js`：数据渲染、分类筛选、规格表动态生成、图片切换、询盘表单（FormSubmit）、WhatsApp 链接、FAQ、移动菜单、滚动揭示
- `assets/products/`：49 张 WebP 产品图（已换牌 XINCARVE，保留 CX/呈雄徽标），共约 2.84MB

**验证**
- `node --check app.js` 通过
- 12 产品图片引用零缺失
- 本地 HTTP 全资源 200

**已知占位（上线前替换）**
- `config.whatsapp` = 假号 8613800000000
- `config.email` / `formEndpoint` = QQ 邮箱，FormSubmit 需首次激活
- `config.isDemo` = true（页面顶部 Demo 提示条）
- `config.paymentLink` 为空（预留在线购买）

**部署**
- `xincarve-site.zip`：Cloudflare Pages 直接上传包
- 域名 `xincarve.com` NS 已指向 Cloudflare，Pages 里 Add custom domain 自动验证

---

## 计划中（未实现）
- 石雕工艺品板块（缺照片）
- 公司/厂房实拍照片、认证证书
- 真实 WhatsApp 号 / 域名邮箱替换
- PayPal / Stripe 在线支付接入（`config.paymentLink`）
- GitHub 仓库关联 Cloudflare Pages 自动部署
