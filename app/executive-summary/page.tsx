import Link from "next/link"; import { Shell } from "../components";
export default function Page(){return <Shell active="summary">
  <section className="summary-hero"><div><p className="eyebrow">EXECUTIVE BRIEF · WEEK 49</p><h1>本週產業訊號：<br/>自主系統的護城河轉向安全節奏、非紅關鍵件與可驗證量產</h1><p>2026.11.29—12.05 · 12 分鐘閱讀</p></div><div className="signal-score"><span>WEEKLY SIGNAL</span><strong>99</strong><small>/100</small><em>持平 vs. last week</em></div></section>
  <article className="executive-content">
    <div className="executive-main">
      <p className="standfirst">AI 競爭開始同時管理模型自我改進速度、資安應變容量、模型—晶片閉環與算力融資；UAV 的可信任要求深入電芯、韌體、蜂群靶測與多供應商後勤；Physical AI 則由人形展示推進到萬分之一失敗率、感知平台併購、關節擴產與真實失敗資料。</p>
      <section><span className="number-label">01 · AI</span><h2>安全節奏、事件應變、模型—晶片閉環與融資合規同時成為控制面</h2><p>AI 加速攻擊讓事件應變業者拒收客戶，Anthropic 以冷卻期與延後訓練管理自我改進；Amazon 把模型、晶片與設計 Agent 綁成閉環，而晶片出口護欄與許可風險已直接影響亞洲資料中心融資。</p><blockquote>台灣建議：建立前沿模型冷卻／第三方評測、預約 IR 容量、Agent 與晶片不可改軌跡；資料中心用租戶 KYC、晶片序號、工作負載與許可狀態建立 lender-ready data room。</blockquote></section>
      <section><span className="number-label">02 · UAV</span><h2>非紅供應鏈深入電芯與韌體，蜂群靶測和多供應商後勤成為新基礎設施</h2><p>美國 Drone Dominance 要求逐階排除受限來源，SES 以 NDAA 合規電芯切入歐洲；Boresight 把蜂群威脅模擬做成服務，EDGE 強調在地主權攔截產能，波蘭則以多份合約擴大訓練與偵察機隊。</p><blockquote>台灣建議：建立多階 BOM、電芯／磁材／晶片原產地與韌體庫證據；以蜂群情境庫、開放式 cueing／C2、批次驗收、備件維修與單次攔截成本提供完整 qualification。</blockquote></section>
      <section><span className="number-label">03 · ROBOT</span><h2>萬分之一失敗率、感知平台、關節產能與真實資料取代單次展示</h2><p>Samsung 把工廠門檻指向 99.99% 成功率，中國出口管制抓住關節與軟體底層；Cognex 收購 RealSense 擴張感知平台，SBB Tech 擴充諧波減速器產能，模型公司則爭奪 Physical AI 失敗資料。</p><blockquote>台灣建議：以每萬次任務失敗、MTBF、卡料復原與完整班次驗收；推進非中製關節、十萬級產測、深度相機量產校準，以及可匿名化、可重播的場域失敗資料標準。</blockquote></section>
    </div>
    <aside className="executive-aside"><div><span>本週三大趨勢</span><ol><li>AI 由能力競賽轉向安全節奏、應變容量與可融資合規</li><li>UAV 的可信任門檻由整機下沉到電芯、韌體與可重複測試</li><li>Physical AI 由動作展示轉向可靠度、感知平台、關節產能與失敗資料</li></ol></div><div><span>對台灣供應鏈啟示</span><p>把模型發布冷卻／事件應變／晶片與租戶追溯，UAV 的多階 BOM／NDAA 電芯／蜂群靶測／多供應商 C2，以及機器人的萬次任務可靠度／3D 感知校準／十萬級關節產測／失敗資料治理，整合成可被銀行、盟友客戶與工廠共同驗證的資格包。</p></div><Link href="/dashboard">開啟互動 Dashboard →</Link><Link className="archive-side-link" href="/executive-summary/archive">查詢歷史摘要 →</Link></aside>
  </article>
</Shell>}
