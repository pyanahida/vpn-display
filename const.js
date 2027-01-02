// Flag
export const FLAGS = {
    US:             "🇺🇸",
    Hong_Kong:      "🇭🇰",
    China:          "🇨🇳",
    Japan:          "🇯🇵",
    Singapore:      "🇸🇬",
    Taiwan:         "🇹🇼",
    Malaysia:       "🇲🇾",
    South_Korea:    "🇰🇷",
    India:          "🇮🇳",
    Indonesia:      "🇮🇩",
    Thailand:       "🇹🇭",
    UK:             "🇬🇧",
    France:         "🇫🇷",
    Germany:        "🇩🇪",
    Switzerland:    "🇨🇭",
    Italy:          "🇮🇹",
    Canada:         "🇨🇦",
    Brazil:         "🇧🇷"
};

// Fault Time
export const FAULT = [
    ["2026-12-31T16:04:00Z", null]
];

// All Pages
export const PAGES = [
    "home"
];

// Fault Announcement
export const faultAnnouncementText = "Hello, the free line fault engineer is currently investigating. The specific recovery time is unknown. If you are in urgent need, you can purchase a membership first.";

// Fault Help

/*export */const faultHelp = `免费线路无法连接

目前免费线路出现故障，恢复时间暂时不明，工程师正在排查中。

可能的原因

免费线路均为直连普通线路，没有任何中转优化，中转线路成本过高，我们无力承担成本提供免费服务。如果你所在的地区运营商封锁较严，可能会出现连接困难。

建议尝试

1. 更换运营商测试：如果你使用的是移动卡，可以尝试切换至联通或电信网络（或家庭宽带）再试
2. 更换节点：尝试其他地区的免费节点，如香港、日本、新加坡等
3. 升级会员：如果着急使用，可以前往购买页面升级 VIP 或 SVIP，选择标注【移动优化】【联通优化】【电信优化】【三网优化】的线路，大概率就能正常使用了

------------

如果以上方法都无效，建议直接升级会员以获得更稳定的连接体验。`;

export const faultHelpEn = `Free lines cannot connect

Our free lines are currently down. The recovery time is not known yet, and our engineers are looking into it.

------------
Possible reasons

All free lines are plain direct connections with no relay or routing optimization. Relayed lines cost too much for us to provide for free. If your ISP applies strict restrictions, you may have trouble connecting.

------------
Things you can try

1. Switch carriers: if you are on China Mobile, try China Unicom or China Telecom, or home broadband instead.
2. Switch nodes: try free nodes in other regions such as Hong Kong, Japan, or Singapore.
3. Upgrade your plan: if you need access right away, go to the purchase page to upgrade to VIP or SVIP, then pick a line labeled Mobile Optimized, Unicom Optimized, Telecom Optimized, or Tri-Network Optimized. That will usually work.

------------
If none of the above helps, we recommend upgrading to a paid membership for a more stable connection.`