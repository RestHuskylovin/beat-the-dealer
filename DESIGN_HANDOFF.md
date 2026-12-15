# 暴打发牌员 (Beat The Dealer) — 最新核心设计备忘录 (`v0.8.1`)

> 供每次上下文压缩后 1 秒对齐进度与所有已锁定规范。

## 1. 商业定位与技术路线（已锁定）
- **目标平台**：Steam 买断制单机独立游戏（国区 ¥15–22 / 国际 $3.99–$4.99），短流程高多巴胺肉鸽构筑 + 开包爽游（3–5 小时本体 + 无尽模式）。
- **开发者条件**：兼职个人开发（2–3h/天）、近零预算、擅长数值与玩法设计。
- **正式技术栈**：**直接以 Web 版（Vite + React + TS + Canvas + 像素图/SVG）作为正式本体**，未来上架 Steam 使用 **Tauri**（Mac 原生 WebKit / Win 原生 WebView2）或 Electron 打包。
  - **测试环境**：日常用 **Safari** 调试（硬件加速满帧 + 音效稳定）；已修复 Safari WebAudio 静音 Bug（主总线改用 `GainNode` 而非 `DynamicsCompressorNode`）。
  - **美术路线**：`48×64` 像素卡框 + `16×16` 像素花色（`public/assets/cards/`，可直接在 Steam 版 Aseprite 里改图热更新）。
  - **音频路线**：BGM 采用 itch.io 商用/CC0 像素循环音乐包；SFX 用程序合成（[sound.ts](file:///Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/src/utils/sound.ts)）+ ChipTone 微调。

## 2. 项目目录与运行
- **主项目（Web 正式本体）**：`/Users/dudu/.gemini/antigravity/scratch/beat-the-dealer`
  - 本地开发服务：`http://localhost:5173/`（Vite）
  - 当前最新版本标签：**`v0.8.1`**（Git `main` 分支）
  - 每次改动必须 `npm run build` 校验 0 报错，并打递增版本 tag 以便随时回溯。
- **早期 Godot 4.8 实验 Demo（已搁置，保留参考）**：`/Users/dudu/.gemini/antigravity/scratch/beat-the-dealer-godot`（`v0.2.1`）

## 3. 核心玩法与数值规范（已锁定）
- **一拳蓄力结算**：3×3 九宫格按 `#1 → #9` 顺序逐格点亮（递增重低音“咚！”+ 激光连携线），最后轰出单发重拳。
- **38 张卡牌（第 1 关「街头扑克局」）**：6 白 / 6 绿 / 8 蓝 / 7 紫 / 6 金 / 5 彩；全卡固定花色 `♠/♥/♦/♣`（总数 ♠9 / ♥9 / ♣10 / ♦10），无升星/碎片概念，重复卡 100% 自动分解为卡尘。
- **8 道封印发牌员护盾**：`1.5K → 14K → 110K → 950K → 7.5M → 95M → 2.5B → 25B`（第 6 关起解锁彩光神包）。
- **单拳爆包上限**：平滑对数曲线 + 紧上限（单拳最多 6 纸包 / 4 金包 / 3 彩光神包）。
- **肉鸽限拳与战败回收**：初始 3 拳（天赋最高 6 拳）；提前破盾获速通包+卡尘；拳数耗尽失败时，未拆卡包折算永久卡尘，且**除牌桌上以外的闲置卡牌自动分解**（白/绿/蓝 100%，紫/金/彩 70%）；卡尘、7 大天赋、图鉴、最高一拳永久保留。
- **4 大规划主题**：1. 街头扑克局（已实现）→ 2. 东方雀神馆 → 3. 霓虹维加斯 → 4. 神秘塔罗殿（未来 DLC 扩展更多主题）。

## 4. 视觉与 UI 硬性红线（已锁定）
- **一屏无滚动（`100vh`）**：《恶魔轮盘》第一人称暗黑赌室空间感——正中央为**对面像素发牌员 + 放平的 3D 透视深绿赌桌**（远端庄家筹码/牌堆，近端玩家 3×3 蓄力盘）；左侧悬浮紧凑街机计分台；右侧边缘悬浮隐藏抽屉栏（`卡包 / 阵容+卡库 / 天赋`，天赋顶栏实时显示卡尘）。
- **统一纯净无中文扑克牌面**（[PokerCard.tsx](file:///Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/src/components/PokerCard.tsx)，4:5 比例薄纸牌）：
  - **白/绿/蓝/紫**：象牙白经典扑克纸面 + 左上/右下角标 + 正中像素花色。
  - **金卡（6 张）**：拉丝金属古铜香槟金箔（无角标，上专属像素金徽记 [GoldIcon.tsx](file:///Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/src/components/GoldIcon.tsx) + 下像素花色）。
  - **彩卡（5 张）**：四边彩虹棱镜框 + 斜向珠光全息牌面（无角标，下方像素花色 + 5 张专属 3D 悬浮像素全息投影 [MythicHologram.tsx](file:///Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/src/components/MythicHologram.tsx)：彩虹神冠 / 小丑帽 / 魔镜棱镜 / 闪电爆星 / 虚空黑洞）；赌桌高悬 3D 投影，抽屉/卡包内收进卡片上半部防裁切。
- **开包体验**：单撕暗藏极品共用神秘卡背不剧透彩卡；全撕高阶出货特写（最多 3 张）居中展示且**随机洗牌打乱顺序**保留悬念；所有卡牌悬停即显示无省略号彩色 `<RichDesc />` 浮窗。
- **破盾进阶**：延迟 1.35s 看清伤害与爆包再弹手动确认弹窗（绝不自动消失），确认前禁用出拳按钮防连点跳关。
- **5 档递进打击特效**（[ImpactFX.tsx](file:///Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/src/components/ImpactFX.tsx)）：T1 试探直拳 → T2 火焰像素拳印 → T3 金红双冲击波+速度线 → T4 紫金雷柱+RGB 撕裂 → T5 黑白漫画反色定格帧+真空吸气+彩虹星爆；破盾自动升 1 档 + 像素护盾碎片飞溅。

## 5. 待办下一步（压缩后立刻继续）
1. **围观群众递进系统（已拍板，下一项立刻做！）**：第 1 关空场单挑 → 随关卡提升，赌桌左右后景暗影里围观像素群众从 0 人逐渐涨到 10–14 人，出拳高伤/破盾时全场狂跳欢呼 + 像素惊叹气泡 + 闪光灯！
2. **中后期 BOSS 特色词条 / 机制**（让每关发牌员不只是血量变厚）。
3. **接入第 2 关「东方雀神馆」**（麻将赌桌 + 新牌型倍率 + 特色卡包）。
4. **接入 itch.io 商用像素循环 BGM** & **Tauri 打包 Steam Demo**。
