# XinCarve Website

境外展示型官网 · 石雕/石材气动工具外贸独立站

XinCarve — a brand of Huian Huangtang Shunxing Machinery Factory (惠安县黄塘顺兴机械厂).
Brand domain: `xincarve.com` · Hosting: Cloudflare Pages (Free) · Registrar: NameSilo.

---

## 这个仓库是什么

纯静态网站，无需构建、无需后端、无需数据库。全部文件直接由 Cloudflare Pages 托管。

```
index.html      网站主页面（结构 + 文案）
css/style.css   样式（深蓝 + 琥珀 B2B 风格）
data.js         全站数据：品牌 / 3 分类 / 12 产品 / 参数 / 图片映射 / 联系配置
app.js          交互：产品渲染、分类筛选、规格弹窗、询盘表单、WhatsApp
assets/products/ 49 张产品图（WebP，已换牌 XINCARVE，保留 CX 徽标）
```

**改内容只需改两个地方：**
- 产品/分类/参数 → `data.js` 里的 `products` / `categories`
- 联系方式 → `data.js` 顶部的 `config`

## ⚠️ 上线前必须替换的配置（data.js → config）

| 字段 | 当前值 | 说明 |
|---|---|---|
| `whatsapp` | `8613800000000` | **占位假号**，换成真实 WhatsApp 号（纯数字，带国家码，不含 + 和空格） |
| `whatsappDisplay` | `+86 138 0000 0000` | 页面显示的号码文本 |
| `email` | `1303294873@qq.com` | 询盘接收邮箱，可换成域名邮箱如 `sales@xincarve.com` |
| `formEndpoint` | `https://formsubmit.co/1303294873@qq.com` | FormSubmit 端点，随 email 同步修改 |
| `isDemo` | `true` | 改为 `false` 会隐藏页面顶部黄色 "Demo setup" 提示条 |
| `paymentLink` | `""` | 预留：以后接 PayPal / Stripe 支付链接时填这里 |

> 询盘表单走 [FormSubmit.co](https://formsubmit.co)（免费、无需后端）。第一次收到询盘时会发一封确认邮件到接收邮箱，**点确认链接激活**后才能正常转发。

## 本地预览

```bash
cd 本目录
python -m http.server 8899
# 浏览器打开 http://127.0.0.1:8899
```

（也可以直接双击 index.html，数据用 script 标签内联加载，无需服务器也能看。）

## 部署到 Cloudflare Pages

两种任选，见仓库外的 `deploy-guide.html`：

- **路径 A · 直接上传**：把本目录文件拖进 Cloudflare Pages 的 "Upload assets"，绑 `xincarve.com` 即可。不用 GitHub。
- **路径 B · Git 关联**：把本仓库 push 到 GitHub，Pages 选 "Connect to Git" 关联，以后 `git push` 自动重新部署。

自定义域名：`xincarve.com` 的 NS 已指向 Cloudflare（gwen / louis.ns.cloudflare.com），在 Pages 项目里 Add custom domain 会自动验证。

## 品牌与素材说明

- 品牌：**XinCarve**（域名 `xincarve.com`，2026-12-02 在 NameSilo 注册，支付宝付款）
- 产品图上的「鲤工 / LIGONG」字样已批量替换为 XINCARVE；**CX / 呈雄徽标按决定保留**
- 产品主体：石雕气动手持工具；兼顾石材五金配件、石雕工艺品（工艺品照片待补）
- 背书：Made in Hui'an — the World Capital of Stone Carving（惠安，世界石雕之都）
- 规格数据以图册现行版本为准（用户提供的版本）

## 版本历史

见 [CHANGELOG.md](CHANGELOG.md)。工作区另有完整项目流水日志 `.workbuddy/memory/CHANGELOG.md`。

---

© 2026 XinCarve · 由 WorkBuddy 生成与维护
