# 暴打发牌员 (Beat The Dealer) — 最新核心设计备忘录 (`v0.11.16`)

> 供每次上下文压缩后 1 秒对齐进度、线上部署地址、版本状态与全部已锁定规范。

## 1. 商业定位、技术栈与线上部署（已锁定）
- **目标平台**：Steam 买断制单机独立游戏（国区 ¥15–22 / 国际 $3.99–$4.99），短流程高多巴胺肉鸽构筑 + 开包爽游。
- **正式技术栈**：Web 正式本体（Vite + React + TS + Canvas + 像素 PNG/SVG），未来使用 **Tauri** 打包上架 Steam。
- **项目目录**：`/Users/dudu/.gemini/antigravity/scratch/beat-the-dealer`
- **GitHub 仓库与永久试玩网址**：
  - 仓库：`https://github.com/RestHuskylovin/beat-the-dealer`
  - **永久公网试玩链接（GitHub Pages）**：`https://resthuskylovin.github.io/beat-the-dealer/`（`.github/workflows/deploy.yml` 监听 `main` 分支自动构建上线，`vite.config.ts` 已设 `base: './'`，全部 2.6KB 卡框与花色图使用相对路径 `assets/cards/...` 并在 `index.html` 首屏 `<link rel="preload">` 预加载）。
- **当前最新版本标签**：**`v0.11.16`**（已推送 GitHub `main` 与全部版本标签；另保留 `v0.9.0` Boss 技能实验版标签在 Git 历史中）。
- **测试工具**：屏幕右下角有极低调半透明 `🔧` 开发者测试按钮（**无密码**，一键解锁全 38 张卡 + 全图鉴 + 50K 尘 + 三种卡包各 ×10 + 全撕权限）。

## 2. 核心玩法与数值平衡（`v0.11.16`）
- **2–3 轮肉鸽护盾曲线**：`1.5K → 18K → 260K → 4.5M → 85M → 3.5B → 40T → 2000T`（第 6 关且单拳 `≥150M` 解锁彩光神包；`format.ts` 的 `T` 单位扩展至 `1e16` 直观显示 `40.00T` / `2000T`）。
- **单张卡精确爆率（Lv.0 → 满幸运 Lv.5）**：
  - 📦 **街头纸包**：金 `1.20% → 2.60%` | 彩 **`0%`**（彻底不可能出彩）
  - ✨ **镀金卡包**：金 `5.30% → 11.4%` | 彩 **`1.14% → 2.07%`**
  - 🌈 **彩光神包**：金 `19.0% → 29.4%` | 彩 **`4.50% → 10.59%`**
- **全撕功能永久分阶解锁**（按历史最高到达关卡 `maxStageIdxReached` 跨轮保留）：1–3 关全锁 → 第 4 关解锁纸包全撕 → 第 7 关解锁金包全撕 → 第 8 关解锁彩包全撕。
- **天赋树优化**（[talents.ts](file:///Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/src/data/talents.ts)）：「👊 连环重拳回响」改为**无放回随机抽取**（每张已上阵卡牌每拳最多因该天赋额外触发 1 次，杜绝单卡吃满 4 次回响刷屏）。
- **永久图鉴收集里程碑系统**（[dexMilestones.ts](file:///Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/src/data/dexMilestones.ts)）：
  - 顶栏「图鉴」可点开查看 **「🃏 全部卡牌 (X/38)」** 与 **「🏆 收集里程碑 (Y/8)」**；
  - 未解锁里程碑与花色暗灰去饱和，达成后点亮金紫光晕永久生效（草根起家 +350 蓄力、8/16/24/32/38 张里程碑、4 金卡开局送金包、每集齐 1 花色倍率 ×1.25）；
  - 未解锁彩卡在图鉴中严格保密，显示 **`？？？`（未知神话）**，绝不剧透卡名与 3D 全息投影。

## 3. 38 张卡牌、金卡图标与 5 张彩卡专属大招演出
- **卡牌名称规范**：所有卡牌标题去掉前置 emoji 与花色符号，只保留干净中文和数字（如 `皇家同花顺`、`黑桃 10`、`大帝`、`皇冠`）；`梅花 J` 修正为 `damage`（蓄力）角色。
- **6 张金卡高对比度珐琅像素图标（零黄色、统一 ~20px 复古像素颗粒，[GoldIcon.tsx](file:///Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/src/components/GoldIcon.tsx)）**：
  - 皇家同花顺（全 1px 黑边冰蓝巨钻）、黄金王牌（20×18 经典扑克衬线大 `A`）、大帝（白银红宝十字帝王权杖）、红黑伯爵（22×16 弧形丝绸左红右黑蝴蝶领结）、黄金左轮（钢银+红木侧面左轮手枪）、点金筹码（翡翠绿+象牙白+紫芯筹码）。
- **5 张彩卡（删除了「虚空荷官」，新增「千面舞者」）与专属 3D 浮空投影 + 触发微演出**（[MythicHologram.tsx](file:///Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/src/components/MythicHologram.tsx) & [MythicTriggerFX.tsx](file:///Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/src/components/MythicTriggerFX.tsx)）：
  1. **皇冠**（原「神之发牌手」）：3D 彩虹皇冠 → 发动时**皇冠正上方金白光晕 + 6 颗像素十字星芒闪闪发光**。
  2. **疯狂小丑**：3D 三叉小丑帽 → 发动时**像素小丑头从卡面钻出顶上帽子、左右俏皮摇头再缩回** + 全场蓄力牌连线。
  3. **量子魔镜**：3D 菱形晶镜 → 发动时**向左侧扫出量子波并短暂虚化变身为左边那张牌的样子**（支持**深拷贝千面舞者**：保持虚化千面卡面并在头顶换金卡图标，不跳变成金卡本体！），结束后变回。
  4. **超暴新星**：3D 闪电爆星 → 发动时**`92vh` 贯屏紫金像素天雷从屏幕最顶部直劈卡面** + 全屏瞬间雷闪 + 电弧火花（无裂纹）。
  5. **千面舞者**（`thousand_mask`，♠ 黑桃引擎）：若其余上阵牌最高为紫卡及以下，连续 **4 次**每次独立随机触发 1 张金卡特效（否则 **2 次**）；3D 全封闭黑边彩虹像素大问号 → 发动时**问号淡出，在原位以等大 3D 尺寸连续闪现化形的金卡像素图标**，结束后问号淡入回归。
- **结算跳字位置**：`.step-pop-badge` 移至卡牌正下方（`bottom: -10px`），绝不遮挡上方全息投影与彩卡触发特效。

## 4. 舞台空间、围观群众与全屏特效修复
- **环绕暗影像素围观群众**（[SpectatorCrowd.tsx](file:///Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/src/components/SpectatorCrowd.tsx)）：
  - 第 1–3 关 `0` 人 → 第 4 关 `1` 人 → 第 5 关 `2` → 第 6 关 `4` → 第 7 关 `5` → 第 8 关 `7` 人沿赌桌 U 型环绕；
  - 6 种复古彩色服饰暗影角色（`z-index: 1..3`，严格低于赌桌 `z-index: 5`，零脸部遮挡）；全场仅保留正中央唯一暖光顶灯打在 Boss 与牌桌之间，NPC 压暗至 `brightness(0.38–0.52)`；出拳/破盾触发有限时长 `1.4s` 欢呼气泡与闪光并自动淡出。
- **全屏特效零黑边 & 开包零剧透**：
  - `ImpactFX` 所有全屏层（T5 黑白漫画帧、速度线、RGB 撕裂、闪光）经 React `createPortal(..., document.body)` 挂载，彻底消除祖先 `transform` 导致的底边/侧边黑边裁切；
  - 全撕极品翻牌浮层期间隐藏底层抽屉汇总与图鉴成就提示（零剧透），同新卡洗牌后永远先翻出的显示 `NEW`，底部「立刻全翻 → 收下极品」锁定恒定高度平滑变色（上方卡牌零跳动）。

## 5. 下一步规划方向
1. **继续丰富玩法深度**：扩充新流派牌型（如顺子/皇家同花顺/全红全黑）或新增特色卡牌。
2. **第 2 关主题「东方雀神馆」**：麻将牌桌视觉、麻将牌型乘区与专属卡池。
3. **音频与 Steam 打包**：接入 itch.io 商用/CC0 像素循环 BGM，使用 Tauri 打包 macOS/Windows 桌面 Demo。
