/* ==========================================================================
   DisplayAudio v2.2 — Full-Screen Acoustic Symphony Engine + Simulator
   - 100vw × 100vh Full-Screen Pure-GPU Opening Choreography (~2.68s)
   - Instant skip on scroll/wheel/touch; hard display:none teardown -> 120fps scroll
   - Event-Driven Interactive macOS Volume & Anti-Pop Simulator
   - Bilingual i18n (zh-CN & en-US) + Dark/Light Theme Switcher
   ========================================================================== */

(function () {
  "use strict";

  const APP_STORE_URL = "https://apps.apple.com/app/displayaudio/id0000000000";

  const I18N = {
    zh: {
      meta_title_index: "DisplayAudio — macOS 外接显示器音量控制与双主机自动切换",
      meta_desc_index: "告别 macOS 外接 HDMI / DP / Type-C 显示器与电视时的音量键禁用符号与 100% 满音量爆音。纯数字感知曲线调音、双主机信号源自动接管、50ms+150ms 物理级防爆音。",
      meta_title_support: "技术支持与常见问题 — DisplayAudio for macOS",
      meta_desc_support: "DisplayAudio 快速上手指南、系统音频权限设置、多显示器记忆配置与 Zero-Mic 驱动增强版免费升级说明。",
      meta_title_privacy: "隐私政策 — DisplayAudio for macOS",
      meta_desc_privacy: "DisplayAudio 隐私政策：零网络访问权限、不收集任何个人信息、所有音频增益计算 100% 在本机内存实时完成。",

      nav_replay_btn: "v2.2 · ↻ 重播动画",
      nav_features: "核心功能",
      nav_compare: "方案对比",
      nav_editions: "下载",
      nav_support: "支持",
      nav_privacy: "隐私",
      nav_store_short: "Mac App Store",
      nav_theme_aria: "切换深色或浅色外观",
      nav_lang_label: "EN",
      nav_lang_aria: "Switch language to English",

      intro_p1: "● MacBook 音频播放中 · 检测到 4K 外接显示器接入...",
      intro_p2: "⚡ CoreAudio 音流跃迁 · 50ms 静音预热 + 150ms 防爆音消峰...",
      intro_p3: "✓ 已接管 4K Studio Display · 原生音量键解锁 · 38% (-18.5 dB)",

      hero_kicker: "macOS 14.2+ · Apple Silicon & Intel · 国区首发 ¥1 / Global $2.99 买断",
      hero_title: "让外接显示器，找回原生音量键",
      hero_subtitle: "告别 HDMI / DP / USB-C 外接屏音量键置灰 🚫 与 100% 满音炸耳。不依赖易失效的 DDC 硬件协议，为每一台显示器提供丝滑原生调音、50ms+150ms 防爆音淡入与双主机信号源自动接管。",
      hero_cta_mas: "前往 Mac App Store 下载",
      hero_secondary_cta: "双版本与免费 Zero-Mic 增强包",

      sim_mode_on: "已开启 DisplayAudio",
      sim_mode_off: "未开启（macOS 默认 🚫）",
      sim_kvm_title: "切换场景：",
      sim_src_usb: "4K 显示器 (USB-C)",
      sim_src_hdmi: "客厅电视 (HDMI)",
      sim_src_win: "切去 Windows → 自动回退",
      sim_menubar_finder: "访达",
      sim_menubar_file: "文件",
      sim_menubar_edit: "编辑",
      sim_menubar_view: "显示",
      sim_telemetry_curve: "感知响度曲线 (γ=2.2) · 32-bit 浮点增益",
      sim_telemetry_locked: "HDMI/DP 直出锁死 0.0 dB · 系统音量键失效",
      sim_fade_ready: "50ms 静音预热 + 150ms 柔和淡入",
      sim_fade_active: "防爆音淡入中：50ms 静音 + 150ms 爬升...",
      sim_fade_fallback: "屏幕已切走：0% CPU 待机 · 已回退内置扬声器",
      sim_fade_warning: "⚠️ 裸系统 100% 满幅输出，唤醒插拔易炸耳",
      sim_menu_target: "目标显示器",
      sim_menu_autoswitch: "接入时自动接管音频",
      sim_menu_antipop: "50ms + 150ms 防爆音淡入",
      sim_hud_prohibited: "无法调节 HDMI/DP 音量",
      sim_kbd_hint: "点击 F10 / F11 / F12、拖动滑块或在菜单栏图标上滚动滚轮，体验实时调音与切换。",

      feat_kicker: "01 · 核心功能",
      feat_title: "简单四件事，彻底做好",
      feat_desc: "不堆砌冗余功能，专注解决外接显示器与双主机桌面的音量痛点。",
      feat1_title: "全接口原生调音，告别 DDC 失灵",
      feat1_desc: "采用契合人耳听感的纯数字感知曲线增益，完全不依赖显示器 DDC/CI 硬件指令。100% 兼容所有 HDMI 电视、DP 显示器、Type-C 拓展坞与 KVM；支持 F10–F12、⌥↑/↓ 与菜单栏滚轮直调。",
      feat1_tag3: "菜单栏图标滚轮",
      feat2_title: "多显示器与 Mac + Windows 自动切换",
      feat2_desc: "显示器从 Windows 切回 Mac 瞬间自动接管音频，并按硬件 UID 恢复该屏幕独立记忆的音量；切走或拔线即刻停止转发并回退至内置扬声器或蓝牙耳机，绝不向黑屏空播。",
      feat2_tag2: "多屏独立记忆",
      feat2_tag3: "切走自动回退",
      feat3_title: "物理级防爆音柔和淡入",
      feat3_desc: "外接屏在唤醒、插拔或切信号源握手瞬间常以 100% 满音量漏音炸耳。引擎内置 50ms 数字静音预热与 150ms 平滑增益淡入曲线，彻底消除突发性高分贝爆音。",
      feat3_tag1: "50ms 静音预热",
      feat3_tag2: "150ms 平滑淡入",
      feat4_title: "一次买断，零网络权限",
      feat4_desc: "拒绝工具软件订阅制套路，一次购买永久使用。应用不申请任何网络访问权限，所有音频浮点缩放 100% 在本机内存实时完成，不录音、不落盘、不收集任何数据。",
      feat4_tag1: "永久买断无内购",
      feat4_tag2: "0 网络权限",

      cmp_kicker: "02 · 方案对比",
      cmp_title: "为什么不依赖传统 DDC？",
      cmp_desc: "传统工具通过显卡 I²C 总线发送慢速硬件指令，在 Apple Silicon HDMI、电视、拓展坞与 KVM 上极易被阻断。",
      cmp_th_dim: "对比维度",
      cmp_th_da: "DisplayAudio",
      cmp_th_ddc: "传统 DDC/CI 工具",
      cmp_th_raw: "macOS 默认",
      cmp_r1_dim: "HDMI 电视 / 拓展坞 / KVM 兼容性",
      cmp_r1_da: "100% 全兼容（纯 CoreAudio 数字层）",
      cmp_r1_ddc: "经常失效（常被 HDMI 与拓展坞屏蔽）",
      cmp_r1_raw: "不支持，弹出 🚫 禁止符号",
      cmp_r2_dim: "按键响应速度与顺滑度",
      cmp_r2_da: "< 3ms 实时响应，无级丝滑",
      cmp_r2_ddc: "200–800ms 硬件延迟，连按易卡顿",
      cmp_r2_raw: "锁死 100% 满音量",
      cmp_r3_dim: "唤醒与插拔瞬间防爆音",
      cmp_r3_da: "50ms 静音预热 + 150ms 柔和淡入",
      cmp_r3_ddc: "无缓冲保护，重连仍易 100% 炸耳",
      cmp_r3_raw: "每次重连直接 100% 输出",
      cmp_r4_dim: "Mac + Windows 双主机切源联动",
      cmp_r4_da: "切回自动接管，切走自动回退内置/耳机",
      cmp_r4_ddc: "无音频路由切换与离线回退能力",
      cmp_r4_raw: "切去 Windows 后仍向黑屏空播",
      cmp_r6_dim: "隐私安全与网络权限",
      cmp_r6_da: "零网络权限，纯内存增益，零数据收集",
      cmp_r6_ddc: "多数第三方版本含联网更新与统计",
      cmp_r6_raw: "系统原生",

      ed_kicker: "03 · 下载与版本 · macOS 14.2+ Universal",
      ed_title: "开始使用 DisplayAudio",
      ed_desc: "唯一官方购买渠道为 Mac App Store。所有已购用户均可免费选用 Zero-Mic 无紫点驱动增强包。",
      ed1_badge: "推荐首选 · 免驱即用",
      ed1_title: "Mac App Store 标准版",
      ed1_lead: "无需安装驱动、无需重启音频服务，下载即刻接管所有外接显示器音量。",
      ed1_li1: "<strong>纯沙盒免驱</strong>：遵循 App Sandbox 安全规范，拖入废纸篓即可无残留卸载。",
      ed1_li2: "<strong>完整功能</strong>：全接口调音、多屏独立记忆、双机自动切换与防爆音淡入。",
      ed1_li3: "<strong>官方托管</strong>：支持 Apple ID 多台 Mac 同步更新与家庭共享。",
      ed1_note: "注：沙盒版采用 macOS 官方系统音频捕获接口缩放音量，接管期间菜单栏右上角会显示标准系统音频紫点（纯内存运算，零录制零联网）。",
      ed1_btn: "前往 Mac App Store 获取",
      ed2_badge: "App Store 已购用户免费可选",
      ed2_title: "Zero-Mic 驱动增强版",
      ed2_lead: "针对追求极致纯净菜单栏的用户，提供经 Apple 公证的纯输出虚拟驱动安装包。",
      ed2_li1: "<strong>零菜单栏紫点/橙点</strong>：自研 0 输入通道纯输出驱动，不注册虚拟麦克风。",
      ed2_li2: "<strong>底层原生融合</strong>：无缝联动系统控制中心滑块与原生音量键。",
      ed2_li3: "<strong>离线自动解锁</strong>：先运行一次 App Store 正版，安装后即自动离线验签并继承配置。",
      ed2_note: "安装要求：请先从 Mac App Store 购买并启动过正版 DisplayAudio，再安装下方 .pkg 增强包。",
      ed2_btn: "下载 Zero-Mic 增强包 (.pkg)",

      sup_kicker: "SUPPORT & FAQ",
      sup_title: "技术支持与常见问题",
      sup_desc: "三步完成外接显示器音量接管。如遇特殊拓展坞或 KVM 硬件环境，欢迎随时联系我们。",
      sup_qs_kicker: "01 · 快速上手",
      sup_qs_title: "三步完成配置",
      sup_qs_desc: "适用于 macOS 14.2 Sonoma / macOS 15 Sequoia 及更高版本。",
      sup_step1_title: "开启系统音频权限",
      sup_step1_body: "首次启动 App Store 版时，前往「系统设置 → 隐私与安全性 → 录屏与系统录音」，在底部「仅系统音频录音」中开启 DisplayAudio。仅用于内存实时缩放音量，不捕获画面或麦克风。（Zero-Mic 版无需此步）",
      sup_step2_title: "勾选目标显示器",
      sup_step2_body: "接上显示器或电视后，点击菜单栏声波屏图标确认已勾选外接屏，并保持「接入时自动接管音频」开启。每台屏幕按硬件 UID 独立记忆专属音量。",
      sup_step3_title: "操控与快捷键",
      sup_step3_li1: "<strong>快捷键</strong>：免权限支持 <kbd>⌥</kbd>+<kbd>↑</kbd>/<kbd>↓</kbd> 与 <kbd>⌥</kbd>+<kbd>M</kbd>，也可在设置开启 <kbd>F10</kbd>–<kbd>F12</kbd> 音量键。",
      sup_step3_li2: "<strong>图标滚轮</strong>：鼠标悬停在菜单栏图标上直接滚动滚轮即可调音。",
      sup_step3_li3: "<strong>多屏切换</strong>：办公室与家里多台屏幕自动识别恢复。",
      sup_faq_kicker: "02 · FAQ",
      sup_faq_title: "常见问题解答",
      sup_faq_aside: "涵盖 Zero-Mic 无紫点迁移、多机购买恢复、双主机切换与卸载清理。",
      faq1_q: "为什么 App Store 版接管时菜单栏有紫点？如何免费切换至 Zero-Mic 无紫点版？",
      faq1_a1: "因 Mac App Store 沙盒不允许安装底层 HAL 驱动，标准版调用官方 CoreAudio Process Tap 接口缩放音量，macOS 会统一显示系统音频紫点。",
      faq1_a2: "若希望<strong>彻底消除菜单栏紫点/橙点</strong>，所有已购用户均可免费安装经 Apple 公证的 <strong>Zero-Mic 驱动增强版</strong>：",
      faq1_a3: "1. 先从 Mac App Store 下载并启动一次正版 DisplayAudio；<br>2. 下载安装 <a href=\"./downloads/DisplayAudio-ZeroMic-Installer.pkg\" data-zeromic-pkg=\"true\" style=\"color:var(--cyan);text-decoration:underline;\">DisplayAudio-ZeroMic-Installer.pkg</a>；<br>3. 启动后自动在本机离线校验购买凭证并继承全部音量配置。",
      faq2_q: "更换新 Mac 或重装系统后如何恢复购买？",
      faq2_a1: "DisplayAudio 为一次买断制，永久绑定于您的 Apple ID。",
      faq2_a2: "在新 Mac 登录同一 Apple ID 从 Mac App Store「已购项目」重新下载即可；若使用 Zero-Mic 增强版，同样先打开一次 App Store 版生成本地签名收据，再安装增强包即可自动解锁。",
      faq3_q: "Mac + Windows 双主机共用显示器时如何避免爆音与空播？",
      faq3_a1: "DisplayAudio 实时监听 CoreAudio 设备存活与热插拔状态：",
      faq3_a2: "1. 信号源切回 Mac 时，先执行 <code>50ms</code> 静音预热 + <code>150ms</code> 柔和淡入，再恢复专属记忆音量；<br>2. 信号源切去 Windows 或拔线时，毫秒级挂起转发（0% CPU）并自动回退至 MacBook 扬声器或已连接的蓝牙耳机。",
      faq4_q: "如何导出音频设备诊断日志？",
      faq4_a1: "可在「偏好设置 → 关于与支持」点击<strong>「复制诊断报告」</strong>，或在终端运行以下命令生成诊断文件（仅含设备名称与路由状态，不含任何音频内容）：",
      faq4_a2: "将生成的 <code>DisplayAudio-Diagnostics.txt</code> 发送至支持邮箱即可。",
      faq5_q: "如何彻底卸载应用或移除虚拟驱动？",
      faq5_a1: "• <strong>App Store 标准版</strong>：退出应用后将 <code>DisplayAudio.app</code> 拖入废纸篓即可，无任何驱动残留。",
      faq5_a2: "• <strong>Zero-Mic 增强版</strong>：在终端执行以下命令即可移除驱动并平滑重启音频服务：",
      copy_btn: "复制",
      copied_btn: "✓ 已复制",
      sup_contact_title: "联系工程团队",
      sup_contact_desc: "特殊型号显示器/拓展坞适配反馈或问题排查，我们通常在 24 小时（工作日）内回复。",

      priv_kicker: "PRIVACY POLICY",
      priv_title: "DisplayAudio 隐私政策",
      priv_desc: "生效日期：2026 年 1 月 1 日 · 符合 Apple App Store「未收集数据 (Data Not Collected)」标准。",
      priv_card1_title: "0 网络访问权限",
      priv_card1_desc: "应用未声明网络客户端权限，不含任何联网请求或统计 SDK。",
      priv_card2_title: "100% 内存实时流转",
      priv_card2_desc: "音频样本仅在本机内存环形缓冲区完成浮点缩放，绝不录音或落盘。",
      priv_card3_title: "0 个人数据收集",
      priv_card3_desc: "无需注册账号，不采集设备指纹，所有偏好设置仅存于本机。",
      priv_h1: "1. 概述与控制者信息",
      priv_p1: "DisplayAudio（以下简称“本软件”）由杭州随游想科技有限公司（Hangzhou Suiyouxiang Technology Co., Ltd.）开发与维护。本软件从底层架构遵循「纯离线运行、零数据收集」原则。",
      priv_h2: "2. 我们不收集任何数据（Data Not Collected）",
      priv_p2: "与 Apple Mac App Store 隐私标签一致，本软件不会收集、存储、传输或共享任何个人数据或使用数据：",
      priv_li1: "<strong>无网络通信</strong>：未启用 <code>com.apple.security.network.client</code> 权限，无法发送任何网络数据包。",
      priv_li2: "<strong>无第三方统计与追踪</strong>：未集成任何分析、崩溃上传或广告 SDK。",
      priv_li3: "<strong>无身份追踪</strong>：不读取姓名、Apple ID、IP 地址或硬件追踪标识符。",
      priv_h3: "3. 音频处理与系统权限说明",
      priv_p3: "为在不支持 DDC/CI 的外接显示器上实现数字调音与防爆音淡入：",
      priv_p3_1: "• <strong>Mac App Store 标准版</strong>使用 Apple 官方 <code>CoreAudio Process Tap API</code>（「仅系统音频录音」权限），仅用于在本机内存中实时缩放输出音量。<br>• <strong>Zero-Mic 驱动增强版</strong>使用 0 输入通道、2 输出通道的本地 <code>AudioServerPlugIn</code> 虚拟设备转发音频帧，不请求任何麦克风或系统录音权限。<br>• 所有音频帧在流经数毫秒内存缓冲区后即覆盖释放，<strong>绝不录制、落盘或离开您的计算机</strong>。",
      priv_h4: "4. 本机配置与离线凭证校验",
      priv_p4: "显示器记忆音量仅通过 macOS <code>UserDefaults</code> 保存在本机。可选的 Zero-Mic 增强包仅在本机离线校验 App Store 签发的本地收据（<code>_MASReceipt</code>），不向任何服务器发送信息。",
      priv_h5: "5. 联系方式",
      priv_p5: "如有任何隐私或安全疑问，请联系：<a href=\"mailto:support@roamix.cn\" style=\"color:var(--emerald);text-decoration:underline;\">support@roamix.cn</a>。<br>法律主体：杭州随游想科技有限公司（Hangzhou Suiyouxiang Technology Co., Ltd.）<br>地址：浙江省杭州市拱墅区上塘街道智尚汇商业中心1幢923室",

      footer_tagline: "专为 macOS 外接显示器与双主机桌面打造的原生级音量控制与防爆音自动切换工具。",
      footer_col_product: "产品",
      footer_col_legal: "支持",
      footer_link_mas: "Mac App Store",
      footer_link_editions: "Zero-Mic 增强包",
      footer_link_features: "方案对比",
      footer_link_support: "技术支持与 FAQ",
      footer_link_privacy: "隐私政策",
      footer_copyright: "© 2026 Hangzhou Suiyouxiang Technology Co., Ltd. 杭州随游想科技有限公司",
      footer_apple_note: "Mac、macOS 与 Mac App Store 是 Apple Inc. 的注册商标。"
    },

    en: {
      meta_title_index: "DisplayAudio — Native Volume Control & Auto-Switching for External Displays on macOS",
      meta_desc_index: "Fix grayed-out macOS volume keys (🚫) and 100% ear-blasting volume spikes on HDMI, DisplayPort, and USB-C monitors & TVs.",
      meta_title_support: "Support & FAQ — DisplayAudio for macOS",
      meta_desc_support: "Quick start guide, System Audio permission setup, multi-monitor UID memory, and free Zero-Mic Driver Edition instructions.",
      meta_title_privacy: "Privacy Policy — DisplayAudio for macOS",
      meta_desc_privacy: "DisplayAudio Privacy Policy: zero network access, zero personal data collection, and 100% in-memory real-time audio gain.",

      nav_replay_btn: "v2.2 · ↻ Replay Intro",
      nav_features: "Features",
      nav_compare: "Compare",
      nav_editions: "Download",
      nav_support: "Support",
      nav_privacy: "Privacy",
      nav_store_short: "Mac App Store",
      nav_theme_aria: "Toggle dark or light appearance",
      nav_lang_label: "中文",
      nav_lang_aria: "切换语言为简体中文",

      intro_p1: "● MacBook Playing Audio · 4K External Display Connected...",
      intro_p2: "⚡ CoreAudio Stream Handoff · 50ms Mute + 150ms Anti-Pop Ramp...",
      intro_p3: "✓ 4K Studio Display Active · Native Keys Unlocked · 38% (-18.5 dB)",

      hero_kicker: "macOS 14.2+ · Apple Silicon & Intel · Launch Special $2.99 (China ¥1) One-Time",
      hero_title: "Native Volume Keys, Back on Every Display",
      hero_subtitle: "End grayed-out 🚫 media keys and 100% ear-blasting spikes on HDMI, DisplayPort, and USB-C monitors & TVs. Zero reliance on flaky DDC commands—just silky perceptual tuning, 50ms+150ms anti-pop fade-in, and Mac + Windows auto-switching.",
      hero_cta_mas: "Download on Mac App Store",
      hero_secondary_cta: "Editions & Free Zero-Mic Package",

      sim_mode_on: "DisplayAudio Active",
      sim_mode_off: "Disabled (macOS Default 🚫)",
      sim_kvm_title: "Scenario:",
      sim_src_usb: "4K Display (USB-C)",
      sim_src_hdmi: "OLED TV (HDMI)",
      sim_src_win: "Switch to Windows → Fallback",
      sim_menubar_finder: "Finder",
      sim_menubar_file: "File",
      sim_menubar_edit: "Edit",
      sim_menubar_view: "View",
      sim_telemetry_curve: "Perceptual Loudness (γ=2.2) · 32-bit Float Gain",
      sim_telemetry_locked: "HDMI/DP Fixed 0.0 dB · System Volume Keys Disabled",
      sim_fade_ready: "50ms Silence Warmup + 150ms Soft Fade-In",
      sim_fade_active: "Anti-Pop Active: 50ms Warmup + 150ms Ramp...",
      sim_fade_fallback: "Switched Away: 0% Idle CPU · Reverted to Mac Speakers",
      sim_fade_warning: "⚠️ Raw 100% Output — High Ear-Blast Risk on Wake",
      sim_menu_target: "Target Display",
      sim_menu_autoswitch: "Auto-Takeover on Connect",
      sim_menu_antipop: "50ms + 150ms Anti-Pop Ramp",
      sim_hud_prohibited: "HDMI/DP Volume Locked",
      sim_kbd_hint: "Click F10 / F11 / F12, drag the slider, or scroll over the menu bar icon to test live tuning.",

      feat_kicker: "01 · CORE FEATURES",
      feat_title: "Four Essentials, Done Right",
      feat_desc: "Zero bloat—focused exclusively on making external monitor audio feel built into macOS.",
      feat1_title: "Universal Native Volume (Zero DDC)",
      feat1_desc: "Scales audio with an equal-loudness perceptual curve in 32-bit float—no fragile DDC/CI hardware commands. Works across every HDMI TV, DP monitor, USB-C hub, and KVM with F10–F12, ⌥↑/↓, and menu bar scroll.",
      feat1_tag3: "Menu Bar Scroll",
      feat2_title: "Multi-Display & Mac + Windows Auto-Switch",
      feat2_desc: "Switch monitor input from Windows back to Mac and DisplayAudio claims routing and restores that display's saved volume by hardware UID. Unplug or switch away and audio falls back to Mac speakers or AirPods.",
      feat2_tag2: "Per-Display Memory",
      feat2_tag3: "Instant Fallback",
      feat3_title: "50ms + 150ms Anti-Pop Soft Fade-In",
      feat3_desc: "External monitors frequently leak a jarring 100% burst on wake or hot-plug. DisplayAudio enforces 50ms of digital silence warmup followed by a 150ms smooth ramp to eliminate sudden volume spikes.",
      feat3_tag1: "50ms Silence Warmup",
      feat3_tag2: "150ms Smooth Ramp",
      feat4_title: "Buy Once, Zero Network Access",
      feat4_desc: "No subscriptions and zero network entitlements. All floating-point gain math runs strictly in volatile RAM in real time—never recorded to disk and never transmitted anywhere.",
      feat4_tag1: "One-Time Purchase",
      feat4_tag2: "0 Network Access",

      cmp_kicker: "02 · COMPARISON",
      cmp_title: "Why Not Legacy DDC Tools?",
      cmp_desc: "DDC tools send slow I²C commands over video pins that Apple Silicon HDMI ports, TVs, docks, and KVMs routinely block.",
      cmp_th_dim: "Capability",
      cmp_th_da: "DisplayAudio",
      cmp_th_ddc: "Legacy DDC/CI Tools",
      cmp_th_raw: "Default macOS",
      cmp_r1_dim: "HDMI TVs, Docks & KVMs",
      cmp_r1_da: "100% Compatible (Pure CoreAudio layer)",
      cmp_r1_ddc: "Frequently blocked by HDMI ports & hubs",
      cmp_r1_raw: "Unsupported — shows 🚫 icon",
      cmp_r2_dim: "Response Speed & Smoothness",
      cmp_r2_da: "< 3ms real-time response, stepless",
      cmp_r2_ddc: "200–800ms I²C bus lag; stutters",
      cmp_r2_raw: "Locked at 100% fixed output",
      cmp_r3_dim: "Wake & Hot-Plug Anti-Pop",
      cmp_r3_da: "50ms silence warmup + 150ms soft ramp",
      cmp_r3_ddc: "No stream buffer — 100% wake bursts",
      cmp_r3_raw: "Blasts at 100% on handshake",
      cmp_r4_dim: "Mac + Windows KVM Auto-Switch",
      cmp_r4_da: "Auto-claims on Mac; falls back on switch-out",
      cmp_r4_ddc: "No audio routing or offline fallback",
      cmp_r4_raw: "Plays silently into off-screen monitor",
      cmp_r6_dim: "Privacy & Network Footprint",
      cmp_r6_da: "Zero network permissions; pure RAM gain",
      cmp_r6_ddc: "Often bundles update & crash trackers",
      cmp_r6_raw: "OS Native",

      ed_kicker: "03 · DOWNLOAD · macOS 14.2+ Universal",
      ed_title: "Start Using DisplayAudio",
      ed_desc: "The Mac App Store is our sole purchase channel. Every customer gets complimentary access to the Zero-Mic Driver package.",
      ed1_badge: "Recommended · Driverless",
      ed1_title: "Mac App Store Standard Edition",
      ed1_lead: "No driver install and no audio service restarts. Download and control external display volume immediately.",
      ed1_li1: "<strong>100% Sandboxed & Driverless</strong>: Drag to Trash anytime for a clean uninstall.",
      ed1_li2: "<strong>Complete Core Features</strong>: Universal tuning, UID memory, KVM auto-switch, and anti-pop ramp.",
      ed1_li3: "<strong>App Store Managed</strong>: Seamless updates and Family Sharing across your Macs.",
      ed1_note: "Note: Uses Apple's official CoreAudio System Audio Tap API, so macOS shows its standard purple audio dot while active (100% in-memory gain, zero recording or network).",
      ed1_btn: "Get on Mac App Store",
      ed2_badge: "Free Optional Package for Buyers",
      ed2_title: "Zero-Mic Driver Edition",
      ed2_lead: "Apple-notarized output-only virtual driver package for users who prefer a spotless menu bar.",
      ed2_li1: "<strong>Zero Menu Bar Dots</strong>: 0-input-channel pure output driver triggers zero purple/orange indicators.",
      ed2_li2: "<strong>Control Center Integration</strong>: Links directly with macOS Sound slider and native media keys.",
      ed2_li3: "<strong>Offline Auto-Unlock</strong>: Launch the App Store edition once, then install to unlock offline and inherit configs.",
      ed2_note: "Requirement: Purchase and launch DisplayAudio from the Mac App Store first, then install the .pkg below.",
      ed2_btn: "Download Zero-Mic Package (.pkg)",

      sup_kicker: "SUPPORT & FAQ",
      sup_title: "Technical Support & FAQ",
      sup_desc: "Set up in three steps. Need help with a dock or KVM? Reach out anytime.",
      sup_qs_kicker: "01 · QUICK START",
      sup_qs_title: "Three-Step Setup",
      sup_qs_desc: "For macOS 14.2 Sonoma, macOS 15 Sequoia, and later.",
      sup_step1_title: "Grant System Audio Permission",
      sup_step1_body: "On first launch of the App Store edition, enable DisplayAudio under System Settings → Privacy & Security → Screen & System Audio Recording ('System Audio Recording Only'). Not required on Zero-Mic Edition.",
      sup_step2_title: "Select Target Display",
      sup_step2_body: "Click the menu bar icon to confirm your external display is selected and keep 'Auto-Takeover on Connect' enabled.",
      sup_step3_title: "Controls & Shortcuts",
      sup_step3_li1: "<strong>Shortcuts</strong>: <kbd>⌥</kbd>+<kbd>↑</kbd>/<kbd>↓</kbd> & <kbd>⌥</kbd>+<kbd>M</kbd> work without extra permissions, or enable <kbd>F10</kbd>–<kbd>F12</kbd>.",
      sup_step3_li2: "<strong>Scroll on Icon</strong>: Hover over the menu bar icon and scroll to adjust volume.",
      sup_step3_li3: "<strong>Multi-Display</strong>: Each display restores its own saved volume automatically.",
      sup_faq_kicker: "02 · FAQ",
      sup_faq_title: "Frequently Asked Questions",
      sup_faq_aside: "Covers Zero-Mic migration, purchase restore, KVM switching, and clean uninstall.",
      faq1_q: "Why does a purple dot show on the App Store edition, and how do I switch to Zero-Mic?",
      faq1_a1: "Because the App Store sandbox disallows HAL drivers, the standard edition uses Apple's CoreAudio Process Tap API, which shows macOS's standard purple audio dot while active.",
      faq1_a2: "To <strong>eliminate all purple/orange dots</strong>, install the free Apple-notarized <strong>Zero-Mic Driver Edition</strong>:",
      faq1_a3: "1. Launch DisplayAudio from the Mac App Store once;<br>2. Install <a href=\"./downloads/DisplayAudio-ZeroMic-Installer.pkg\" data-zeromic-pkg=\"true\" style=\"color:var(--cyan);text-decoration:underline;\">DisplayAudio-ZeroMic-Installer.pkg</a>;<br>3. It verifies your local App Store receipt offline and migrates all volume settings automatically.",
      faq2_q: "How do I restore my purchase on a new Mac?",
      faq2_a1: "DisplayAudio is a one-time purchase tied to your Apple ID.",
      faq2_a2: "Re-download from Mac App Store → Purchased. For Zero-Mic Edition, launch the App Store version once on the new Mac first, then run the Zero-Mic installer.",
      faq3_q: "How does Mac + Windows dual-host KVM switching prevent pops and silent playback?",
      faq3_a1: "DisplayAudio watches CoreAudio device alive & hot-plug events:",
      faq3_a2: "1. Switching to Mac runs a <code>50ms</code> silence warmup + <code>150ms</code> soft fade-in to your saved volume;<br>2. Switching to Windows suspends forwarding (0% CPU) and falls back to Mac speakers or AirPods.",
      faq4_q: "How do I export diagnostic logs?",
      faq4_a1: "Click <strong>Copy Diagnostic Report</strong> in Preferences → About & Support, or run in Terminal:",
      faq4_a2: "Attach <code>DisplayAudio-Diagnostics.txt</code> from your Desktop to your email.",
      faq5_q: "How do I uninstall DisplayAudio or the Zero-Mic driver?",
      faq5_a1: "• <strong>App Store Edition</strong>: Quit and drag <code>DisplayAudio.app</code> to Trash.",
      faq5_a2: "• <strong>Zero-Mic Edition</strong>: Run in Terminal to remove the HAL driver and restart coreaudiod:",
      copy_btn: "Copy",
      copied_btn: "✓ Copied",
      sup_contact_title: "Contact Engineering Support",
      sup_contact_desc: "Questions on a specific TV, dock, or KVM? We reply within 24 business hours.",

      priv_kicker: "PRIVACY POLICY",
      priv_title: "DisplayAudio Privacy Policy",
      priv_desc: "Effective January 1, 2026 · Certified 'Data Not Collected' on Apple App Store.",
      priv_card1_title: "Zero Network Access",
      priv_card1_desc: "No network entitlements, HTTP requests, or analytics SDKs.",
      priv_card2_title: "100% In-Memory DSP",
      priv_card2_desc: "Audio frames are scaled in RAM ring buffers—never recorded or written to disk.",
      priv_card3_title: "Zero Personal Data",
      priv_card3_desc: "No accounts or tracking. Preferences stay locally on your Mac.",
      priv_h1: "1. Overview",
      priv_p1: "DisplayAudio is developed by Hangzhou Suiyouxiang Technology Co., Ltd. around strict offline-only, zero-data-collection architecture.",
      priv_h2: "2. Data Not Collected",
      priv_p2: "Aligned with our Mac App Store Privacy Label, DisplayAudio collects, stores, or transmits zero personal or usage data:",
      priv_li1: "<strong>Zero Network Communication</strong>: Ships without <code>com.apple.security.network.client</code>.",
      priv_li2: "<strong>Zero Analytics or Trackers</strong>: No third-party analytics or crash SDKs.",
      priv_li3: "<strong>Zero Identifiers</strong>: Never accesses your Apple ID, IP, or hardware identifiers.",
      priv_h3: "3. Real-Time Audio Processing",
      priv_p3: "To enable digital volume and anti-pop on fixed-volume external displays:",
      priv_p3_1: "• <strong>App Store Edition</strong> uses Apple's <code>CoreAudio Process Tap API</code> strictly in RAM to scale outbound audio.<br>• <strong>Zero-Mic Edition</strong> uses a 0-input, 2-output local <code>AudioServerPlugIn</code> virtual device.<br>• Audio frames live in memory for milliseconds and are <strong>never recorded, saved, or transmitted</strong>.",
      priv_h4: "4. Local Preferences & Offline Receipt Check",
      priv_p4: "Settings are stored locally via <code>UserDefaults</code>. Zero-Mic Edition validates your local <code>_MASReceipt</code> 100% offline.",
      priv_h5: "5. Contact",
      priv_p5: "Questions? Email <a href=\"mailto:support@roamix.cn\" style=\"color:var(--emerald);text-decoration:underline;\">support@roamix.cn</a>.<br>Legal Entity: Hangzhou Suiyouxiang Technology Co., Ltd. (杭州随游想科技有限公司)<br>Address: Room 923, Building 1, Zhishanghui Commercial Center, Shangtang Street, Gongshu District, Hangzhou, Zhejiang, China",

      footer_tagline: "Native volume control, anti-pop fade-in, and dual-host auto-switching for external displays on macOS.",
      footer_col_product: "Product",
      footer_col_legal: "Support",
      footer_link_mas: "Mac App Store",
      footer_link_editions: "Zero-Mic Package",
      footer_link_features: "Comparison",
      footer_link_support: "Support & FAQ",
      footer_link_privacy: "Privacy Policy",
      footer_copyright: "© 2026 Hangzhou Suiyouxiang Technology Co., Ltd.",
      footer_apple_note: "Mac, macOS, and Mac App Store are trademarks of Apple Inc."
    }
  };

  /* ------------------------------------------------------------------------
     1. Language & Theme State
     ------------------------------------------------------------------------ */
  function detectInitialLang() {
    try {
      const saved = localStorage.getItem("da_lang");
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {}
    const navLang = (navigator.language || "zh").toLowerCase();
    return navLang.startsWith("zh") ? "zh" : "en";
  }

  function detectInitialTheme() {
    try {
      const saved = localStorage.getItem("da_theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {}
    return "dark";
  }

  let currentLang = detectInitialLang();
  let currentTheme = detectInitialTheme();

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("da_theme", theme);
    } catch (_) {}

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#000000" : "#f7f6f1");
    }

    const sunIcon = document.getElementById("theme-icon-sun");
    const moonIcon = document.getElementById("theme-icon-moon");
    if (sunIcon && moonIcon) {
      sunIcon.style.display = theme === "dark" ? "block" : "none";
      moonIcon.style.display = theme === "light" ? "block" : "none";
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang] || I18N.zh;
    document.documentElement.setAttribute("lang", lang === "zh" ? "zh-CN" : "en");
    try {
      localStorage.setItem("da_lang", lang);
    } catch (_) {}

    const pageKey = document.body.getAttribute("data-page") || "index";
    if (dict["meta_title_" + pageKey]) document.title = dict["meta_title_" + pageKey];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict["meta_desc_" + pageKey]) {
      metaDesc.setAttribute("content", dict["meta_desc_" + pageKey]);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const k = el.getAttribute("data-i18n");
      if (dict[k] !== undefined) el.textContent = dict[k];
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const k = el.getAttribute("data-i18n-html");
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const k = el.getAttribute("data-i18n-aria");
      if (dict[k] !== undefined) el.setAttribute("aria-label", dict[k]);
    });

    document.querySelectorAll("[data-appstore-link]").forEach(function (el) {
      el.setAttribute("href", APP_STORE_URL);
    });

    if (typeof window.__daRefreshSimulatorLocale === "function") {
      window.__daRefreshSimulatorLocale();
    }
  }

  /* ------------------------------------------------------------------------
     2. Full-Screen 100vw × 100vh Pure-GPU Opening Choreography
     ------------------------------------------------------------------------ */
  function initOpeningChoreography() {
    const overlay = document.getElementById("intro-overlay");
    if (!overlay) {
      document.body.classList.remove("intro-prep");
      return;
    }

    let endTimer = null;
    let sweepTimer = null;
    let running = false;

    function finishIntroImmediate() {
      if (endTimer) {
        clearTimeout(endTimer);
        endTimer = null;
      }
      if (sweepTimer) {
        clearTimeout(sweepTimer);
        sweepTimer = null;
      }
      running = false;
      document.body.classList.remove("intro-prep", "intro-running");
      document.body.classList.add("intro-done");
    }

    function playIntro(isManualReplay) {
      const prefersReduced =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!isManualReplay && prefersReduced) {
        finishIntroImmediate();
        return;
      }

      if (endTimer) clearTimeout(endTimer);
      if (sweepTimer) clearTimeout(sweepTimer);
      running = true;

      document.body.classList.remove("intro-done", "intro-running");
      document.body.classList.add("intro-prep");
      void overlay.offsetWidth;

      window.requestAnimationFrame(function () {
        document.body.classList.add("intro-running");
      });

      sweepTimer = setTimeout(function () {
        if (running && typeof window.__daPlayIntroSweep === "function") {
          window.__daPlayIntroSweep();
        }
      }, 2120);

      endTimer = setTimeout(function () {
        finishIntroImmediate();
      }, 2680);
    }

    function onUserScrollInterrupt() {
      if (running) finishIntroImmediate();
    }
    window.addEventListener("wheel", onUserScrollInterrupt, { passive: true });
    window.addEventListener("touchmove", onUserScrollInterrupt, { passive: true });

    const replayBtn = document.getElementById("replay-intro-btn");
    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        if (window.scrollY > 30) {
          window.scrollTo({ top: 0, behavior: "smooth" });
          setTimeout(function () { playIntro(true); }, 240);
        } else {
          playIntro(true);
        }
      });
    }

    playIntro(false);
  }

  /* ------------------------------------------------------------------------
     3. Ultra-Lightweight Sticky Header Border Check
     ------------------------------------------------------------------------ */
  function initHeaderBorder() {
    const header = document.getElementById("site-header");
    if (!header) return;
    let isScrolled = false;

    window.addEventListener(
      "scroll",
      function () {
        const next = window.scrollY > 10;
        if (next !== isScrolled) {
          isScrolled = next;
          header.classList.toggle("is-scrolled", isScrolled);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     4. Event-Driven Interactive macOS Simulator (0% CPU/GPU when idle!)
     ------------------------------------------------------------------------ */
  function initHeroSimulator() {
    const frame = document.getElementById("sim-monitor-frame");
    if (!frame) return;

    const slider = document.getElementById("sim-volume-slider");
    const muteBtn = document.getElementById("sim-mute-btn");
    const volPctLabel = document.getElementById("sim-vol-pct");
    const menubarPct = document.getElementById("sim-menubar-pct");
    const menubarTrigger = document.getElementById("sim-menubar-trigger");
    const menuStatusText = document.getElementById("sim-menu-status");
    const menuTargetName = document.getElementById("sim-target-name");
    const routeBadgeText = document.getElementById("sim-route-text");
    const gainReadout = document.getElementById("sim-gain-db");
    const telemetryDesc = document.getElementById("sim-telemetry-desc");
    const fadeToast = document.getElementById("sim-fade-toast");
    const hudOverlay = document.getElementById("sim-hud-overlay");
    const hudIconBox = document.getElementById("sim-hud-icon");
    const hudCaption = document.getElementById("sim-hud-caption");
    const chicletsWrap = document.getElementById("sim-hud-chiclets");
    const waveformStage = document.getElementById("sim-waveform-stage");

    const devices = {
      usb: {
        vol: 38,
        muted: false,
        isExternal: true,
        nameZh: "QSN-CBB 4K Studio (DisplayAudio)",
        nameEn: "QSN-CBB 4K Studio (DisplayAudio)",
        rawZh: "QSN-CBB 4K (USB-C 直出)",
        rawEn: "QSN-CBB 4K (Raw USB-C)"
      },
      hdmi: {
        vol: 24,
        muted: false,
        isExternal: true,
        nameZh: "LG C4 OLED TV (DisplayAudio)",
        nameEn: "LG C4 OLED TV (DisplayAudio)",
        rawZh: "LG C4 OLED TV (HDMI 直出)",
        rawEn: "LG C4 OLED TV (Raw HDMI)"
      },
      win: {
        vol: 46,
        muted: false,
        isExternal: false,
        nameZh: "MacBook Pro 扬声器 (自动回退)",
        nameEn: "MacBook Pro Speakers (Fallback)",
        rawZh: "QSN-CBB 4K (黑屏空播中...)",
        rawEn: "QSN-CBB 4K (Playing into blank screen...)"
      }
    };

    let simEnabled = true;
    let activeDeviceKey = "usb";
    let fadeRampProgress = 1.0;
    let fadeStatusMode = "ready";
    let hudPulseTimer = null;
    let fadeTimer = null;

    const chiclets = [];
    chicletsWrap.innerHTML = "";
    for (let i = 0; i < 16; i++) {
      const div = document.createElement("div");
      div.className = "hud-chiclet";
      chicletsWrap.appendChild(div);
      chiclets.push(div);
    }

    const waveBars = [];
    const envelope = [
      0.32, 0.48, 0.66, 0.82, 0.60, 0.90, 1.00, 0.74, 0.58, 0.86,
      0.95, 0.78, 0.64, 0.88, 0.72, 0.56, 0.76, 0.60, 0.44, 0.30
    ];
    waveformStage.innerHTML = "";
    for (let i = 0; i < envelope.length; i++) {
      const bar = document.createElement("div");
      bar.className = "wave-bar";
      waveformStage.appendChild(bar);
      waveBars.push(bar);
    }

    function updateBarsTransform() {
      const dev = devices[activeDeviceKey];
      const effectiveVol = !simEnabled ? 100 : dev.muted ? 0 : dev.vol * fadeRampProgress;
      const amp = !simEnabled ? 0.96 : Math.pow(effectiveVol / 100, 0.78);

      for (let i = 0; i < waveBars.length; i++) {
        if (amp <= 0.01) {
          waveBars[i].style.transform = "scaleY(0.07)";
          waveBars[i].style.opacity = "0.28";
        } else {
          const s = Math.max(0.08, Math.min(1, envelope[i] * amp));
          waveBars[i].style.transform = "scaleY(" + s.toFixed(3) + ")";
          waveBars[i].style.opacity = "0.92";
        }
      }
    }

    function speakerSvg(level, prohibited) {
      if (prohibited) {
        return (
          '<svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
          '<path d="M11 19H17.5L26 11.5V36.5L17.5 29H11C9.9 29 9 28.1 9 27V21C9 19.9 9.9 19 11 19Z" fill="currentColor" opacity="0.55"/>' +
          '<circle cx="33" cy="24" r="9.5" stroke="#f2644e" stroke-width="3"/>' +
          '<line x1="26.5" y1="30.5" x2="39.5" y2="17.5" stroke="#f2644e" stroke-width="3" stroke-linecap="round"/>' +
          "</svg>"
        );
      }
      if (level <= 0) {
        return (
          '<svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
          '<path d="M11 19H17.5L26 11.5V36.5L17.5 29H11C9.9 29 9 28.1 9 27V21C9 19.9 9.9 19 11 19Z" fill="currentColor"/>' +
          '<path d="M32 19L40 27M40 19L32 27" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>' +
          "</svg>"
        );
      }
      let arcs = "";
      if (level >= 1) arcs += '<path d="M30.5 19.2C33.1 21.8 33.1 26.2 30.5 28.8" stroke="#5ac8fa" stroke-width="2.8" stroke-linecap="round"/>';
      if (level >= 2) arcs += '<path d="M34.8 15.2C39.6 20.1 39.6 27.9 34.8 32.8" stroke="#30d158" stroke-width="2.8" stroke-linecap="round"/>';
      if (level >= 3) arcs += '<path d="M39 11.4C46 18.4 46 29.6 39 36.6" stroke="#30d158" stroke-width="2.8" stroke-linecap="round"/>';
      return (
        '<svg width="40" height="40" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
        '<path d="M10 19H16.5L25 11.5V36.5L16.5 29H10C8.9 29 8 28.1 8 27V21C8 19.9 8.9 19 10 19Z" fill="currentColor"/>' +
        arcs +
        "</svg>"
      );
    }

    function updateMenuBarIconBars(effectiveVol) {
      const b1 = document.getElementById("sim-mb-bar1");
      const b2 = document.getElementById("sim-mb-bar2");
      const b3 = document.getElementById("sim-mb-bar3");
      const slash = document.getElementById("sim-mb-slash");
      if (!b1 || !b2 || !b3 || !slash) return;

      if (!simEnabled) {
        slash.style.display = "none";
        b1.setAttribute("opacity", "1");
        b2.setAttribute("opacity", "1");
        b3.setAttribute("opacity", "1");
        return;
      }
      if (effectiveVol <= 0) {
        slash.style.display = "block";
        b1.setAttribute("opacity", "0.35");
        b2.setAttribute("opacity", "0.35");
        b3.setAttribute("opacity", "0.35");
      } else {
        slash.style.display = "none";
        const midAlpha = effectiveVol < 35 ? "0.45" : effectiveVol < 70 ? "0.8" : "1";
        b1.setAttribute("opacity", midAlpha);
        b2.setAttribute("opacity", "1");
        b3.setAttribute("opacity", midAlpha);
      }
    }

    function pulseHud() {
      hudOverlay.classList.add("is-pulsing");
      if (hudPulseTimer) clearTimeout(hudPulseTimer);
      hudPulseTimer = setTimeout(function () {
        hudOverlay.classList.remove("is-pulsing");
      }, 200);
    }

    function triggerAntiPopFadeIn() {
      if (!simEnabled) return;
      if (fadeTimer) clearInterval(fadeTimer);
      fadeStatusMode = "active";
      fadeRampProgress = 0.05;
      renderSimulatorState();

      const start = performance.now();
      fadeTimer = setInterval(function () {
        const elapsed = performance.now() - start;
        if (elapsed < 100) {
          fadeRampProgress = 0.05;
        } else if (elapsed < 420) {
          fadeRampProgress = Math.min(1.0, (elapsed - 100) / 320);
        } else {
          fadeRampProgress = 1.0;
          fadeStatusMode = "ready";
          clearInterval(fadeTimer);
          fadeTimer = null;
        }
        renderSimulatorState();
      }, 32);
    }

    function computePerceptualDb(volPct) {
      if (volPct <= 0) return "-∞ dB";
      const linearGain = Math.pow(volPct / 100, 2.2);
      const db = 20 * Math.log10(Math.max(linearGain, 0.0001));
      return (db >= -0.05 ? "0.0" : db.toFixed(1)) + " dB";
    }

    function renderSimulatorState() {
      const dict = I18N[currentLang] || I18N.zh;
      const dev = devices[activeDeviceKey];
      const effectiveVol = dev.muted ? 0 : dev.vol;

      frame.classList.toggle("is-locked-mode", !simEnabled);

      document.querySelectorAll("[data-sim-mode]").forEach(function (btn) {
        const isOnBtn = btn.getAttribute("data-sim-mode") === "on";
        const active = (isOnBtn && simEnabled) || (!isOnBtn && !simEnabled);
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });

      document.querySelectorAll("[data-sim-src]").forEach(function (btn) {
        btn.classList.toggle("is-selected", btn.getAttribute("data-sim-src") === activeDeviceKey);
      });

      if (!simEnabled) {
        menubarPct.textContent = "100% 🚫";
        routeBadgeText.textContent = currentLang === "zh" ? dev.rawZh : dev.rawEn;
        gainReadout.textContent = "0.0 dB · 100%";
        telemetryDesc.textContent = dict.sim_telemetry_locked;
        fadeToast.textContent = dict.sim_fade_warning;
        fadeToast.style.color = "#ff8573";
        fadeToast.style.borderColor = "rgba(242,100,78,0.4)";
        fadeToast.style.background = "rgba(242,100,78,0.16)";
        hudIconBox.innerHTML = speakerSvg(0, true);
        hudCaption.textContent = currentLang === "zh" ? dev.rawZh : dev.rawEn;
        updateMenuBarIconBars(100);
      } else {
        const mutedWord = currentLang === "zh" ? "静音" : "Muted";
        slider.value = String(effectiveVol);
        volPctLabel.textContent = dev.muted || dev.vol === 0 ? mutedWord : dev.vol + "%";
        menubarPct.textContent = dev.muted || dev.vol === 0 ? "MUTE" : dev.vol + "%";

        const devTitle = currentLang === "zh" ? dev.nameZh : dev.nameEn;
        routeBadgeText.textContent = devTitle;
        menuStatusText.textContent =
          (activeDeviceKey === "win" ? "⚪️ " : "🟢 ") +
          (currentLang === "zh" ? "输出: " : "Output: ") +
          (activeDeviceKey === "usb"
            ? "QSN-CBB 4K"
            : activeDeviceKey === "hdmi"
            ? "LG C4 OLED TV"
            : currentLang === "zh"
            ? "内置扬声器"
            : "Built-in Speakers");
        menuTargetName.textContent = activeDeviceKey === "hdmi" ? "LG C4 OLED" : "QSN-CBB 4K";

        gainReadout.textContent = computePerceptualDb(effectiveVol) + " · " + effectiveVol + "%";
        telemetryDesc.textContent = dict.sim_telemetry_curve;

        fadeToast.style.color = "#30d158";
        fadeToast.style.borderColor = "rgba(48,209,88,0.26)";
        fadeToast.style.background = "rgba(48,209,88,0.12)";
        fadeToast.textContent =
          activeDeviceKey === "win"
            ? dict.sim_fade_fallback
            : fadeStatusMode === "active"
            ? dict.sim_fade_active
            : dict.sim_fade_ready;

        const filledCount = Math.round((effectiveVol / 100) * 16);
        chiclets.forEach(function (c, idx) {
          c.classList.toggle("is-filled", idx < filledCount);
        });

        const iconLevel = effectiveVol === 0 ? 0 : effectiveVol < 34 ? 1 : effectiveVol < 68 ? 2 : 3;
        hudIconBox.innerHTML = speakerSvg(iconLevel, false);
        hudCaption.textContent = devTitle;
        updateMenuBarIconBars(effectiveVol);
      }

      updateBarsTransform();
    }

    window.__daPlayIntroSweep = function () {
      if (!simEnabled) return;
      for (let i = 0; i < waveBars.length; i++) {
        waveBars[i].style.transform = "scaleY(0.10)";
      }
      setTimeout(function () {
        updateBarsTransform();
        pulseHud();
      }, 90);
    };

    document.querySelectorAll("[data-sim-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nextOn = btn.getAttribute("data-sim-mode") === "on";
        if (simEnabled === nextOn) {
          pulseHud();
          return;
        }
        simEnabled = nextOn;
        if (simEnabled && devices[activeDeviceKey].isExternal) {
          triggerAntiPopFadeIn();
        } else {
          renderSimulatorState();
        }
        pulseHud();
      });
    });

    document.querySelectorAll("[data-sim-src]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-sim-src");
        if (!devices[target]) return;
        activeDeviceKey = target;
        if (simEnabled && devices[target].isExternal) {
          triggerAntiPopFadeIn();
        } else {
          fadeRampProgress = 1.0;
          fadeStatusMode = target === "win" ? "fallback" : "ready";
          renderSimulatorState();
        }
        pulseHud();
      });
    });

    function setVolume(newVol) {
      if (!simEnabled) {
        pulseHud();
        return;
      }
      const clamped = Math.max(0, Math.min(100, Math.round(newVol)));
      const dev = devices[activeDeviceKey];
      dev.vol = clamped;
      dev.muted = clamped === 0;
      renderSimulatorState();
      pulseHud();
    }

    function toggleMute() {
      if (!simEnabled) {
        pulseHud();
        return;
      }
      const dev = devices[activeDeviceKey];
      if (!dev.muted && dev.vol > 0) {
        dev.muted = true;
      } else {
        dev.muted = false;
        if (dev.vol === 0) dev.vol = 32;
      }
      renderSimulatorState();
      pulseHud();
    }

    slider.addEventListener("input", function (e) {
      setVolume(Number(e.target.value));
    });
    muteBtn.addEventListener("click", toggleMute);
    menubarTrigger.addEventListener("click", toggleMute);
    menubarTrigger.addEventListener(
      "wheel",
      function (e) {
        e.preventDefault();
        if (!simEnabled) {
          pulseHud();
          return;
        }
        const dev = devices[activeDeviceKey];
        setVolume((dev.muted ? 0 : dev.vol) + (e.deltaY < 0 ? 4 : -4));
      },
      { passive: false }
    );

    function flashKey(id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.add("is-pressed");
      setTimeout(function () {
        el.classList.remove("is-pressed");
      }, 120);
    }

    const k10 = document.getElementById("sim-key-f10");
    const k11 = document.getElementById("sim-key-f11");
    const k12 = document.getElementById("sim-key-f12");
    if (k10) k10.addEventListener("click", function () { flashKey("sim-key-f10"); toggleMute(); });
    if (k11) k11.addEventListener("click", function () {
      flashKey("sim-key-f11");
      if (!simEnabled) { pulseHud(); return; }
      const dev = devices[activeDeviceKey];
      setVolume((dev.muted ? 0 : dev.vol) - 6);
    });
    if (k12) k12.addEventListener("click", function () {
      flashKey("sim-key-f12");
      if (!simEnabled) { pulseHud(); return; }
      const dev = devices[activeDeviceKey];
      setVolume((dev.muted ? 0 : dev.vol) + 6);
    });

    window.__daRefreshSimulatorLocale = renderSimulatorState;
    renderSimulatorState();
  }

  /* ------------------------------------------------------------------------
     5. Global Initialization
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(currentTheme);
    initHeaderBorder();
    initHeroSimulator();
    applyLanguage(currentLang);
    initOpeningChoreography();

    const langBtn = document.getElementById("lang-toggle-btn");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        applyLanguage(currentLang === "zh" ? "en" : "zh");
      });
    }

    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
      });
    }

    const mobileBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("primary-nav-links");
    if (mobileBtn && navLinks) {
      mobileBtn.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("is-open");
        mobileBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
      navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          navLinks.classList.remove("is-open");
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    document.querySelectorAll("[data-copy-target]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-copy-target");
        const pre = id ? document.getElementById(id) : null;
        if (!pre || !navigator.clipboard) return;
        const dict = I18N[currentLang] || I18N.zh;
        navigator.clipboard.writeText(pre.textContent.trim()).then(function () {
          btn.textContent = dict.copied_btn || "✓ Copied";
          setTimeout(function () {
            btn.textContent = (I18N[currentLang] || I18N.zh).copy_btn || "Copy";
          }, 1500);
        });
      });
    });
  });
})();
