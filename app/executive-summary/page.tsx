import Link from "next/link"; import { Shell } from "../components";
export default function Page(){return <Shell active="summary">
  <section className="summary-hero"><div><p className="eyebrow">EXECUTIVE BRIEF · WEEK 48</p><h1>本週產業訊號：<br/>自主系統的控制點移向執行權限、在地工業化與現場證據</h1><p>2026.11.22—11.28 · 12 分鐘閱讀</p></div><div className="signal-score"><span>WEEKLY SIGNAL</span><strong>99</strong><small>/100</small><em>持平 vs. last week</em></div></section>
  <article className="executive-content">
    <div className="executive-main">
      <p className="standfirst">AI 的競爭由模型能力延伸到 Agent 執行權限、晶片去向與跨境算力；UAV 以跨國共製、偵測法規、商用事故與蜂群歸因檢驗完整營運；Physical AI 則用完整班次、客戶共訓、製造設備與關節標準，把量產敘事拉回可驗證的現場工程。</p>
      <section><span className="number-label">01 · AI</span><h2>模型能力、Agent 權限與晶片去向形成三層控制面</h2><p>GPT-6.2 的高能力門檻與可控性出現取捨，美國銀行把 Agent 納入最小權限與 Kill Switch；美國晶片追蹤、海外算力許可及反蒸餾措施，則把合規從硬體出口延伸到執行與知識取得。</p><blockquote>台灣建議：建立版本級指令與拒答評測、Agent 短效身分／不可改稽核／停機演練，以及晶片序號、租戶、運算規模和最終用途追溯；新興主權 AI 專案同步做制裁與轉租審查。</blockquote></section>
      <section><span className="number-label">02 · UAV</span><h2>共製、偵測法規、商用事故與蜂群歸因決定可信部署</h2><p>加烏與德烏把實戰迭代移入盟友產線，美國釐清多類偵測技術的合法邊界；Amazon 事故暴露住宅末端感知風險，RAF 蜂群事件則顯示成功驅離仍不等於完成歸因。</p><blockquote>台灣建議：將非紅 BOM、動力／通訊替代料、在地產線導入與變更追溯做成共製套件；以纜線辨識、事故記錄、資料最小化、蜂群飽和、取證與每次攔截成本驗證 C-UAS／BVLOS。</blockquote></section>
      <section><span className="number-label">03 · ROBOT</span><h2>完整班次、客戶共訓、製程設備與關節標準重塑量產門檻</h2><p>小米以八小時連續運作驗證班次能力，XPENG 共用車與機器人全棧，Volvo 由客戶團隊訓練 AEON；Tesla 追逐驅動製造設備，韓國則用共同資料標準降低關節比較與採購成本。</p><blockquote>台灣建議：用完整班次成功率、節拍、能耗、接管率與 MTBF 驗收；推動 Train–Validate–Deploy 工具鏈、KS／ISO 對齊的關節 datasheet，以及含閉環量測、良率追溯的驅動製程包。</blockquote></section>
    </div>
    <aside className="executive-aside"><div><span>本週三大趨勢</span><ol><li>AI 由能力發布轉向執行期權限、算力去向與知識取得控制</li><li>UAV 由平台性能轉向共製、法規、事故證據與事後歸因</li><li>Physical AI 由展示轉向完整班次、客戶共訓、製程設備與關節標準</li></ol></div><div><span>對台灣供應鏈啟示</span><p>把高能力模型的版本／指令驗收、Agent 身分與 Kill Switch、晶片／雲端去向追溯，UAV 的非紅共製／BVLOS 事故資料／分層偵測與取證，以及機器人的完整班次 KPI／關節資料模型／製程量測整合成可稽核資格包；以「零組件＋製程設備＋現場證據」升級供應鏈角色。</p></div><Link href="/dashboard">開啟互動 Dashboard →</Link><Link className="archive-side-link" href="/executive-summary/archive">查詢歷史摘要 →</Link></aside>
  </article>
</Shell>}
