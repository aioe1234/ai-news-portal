import Link from "next/link";
import { Shell } from "../components";
import { summaryArchive } from "./archive/data";

export default function Page() {
  const summary = summaryArchive[0];
  const midweek = summary.dateRange.includes("週中加更");
  return <Shell active="summary">
    <section className="summary-hero"><div><p className="eyebrow">EXECUTIVE BRIEF · WEEK {summary.week}{midweek ? " · 週中加更" : ""}</p><h1>本期產業訊號：<br/>{summary.title}</h1><p>{summary.dateRange} · 12 分鐘閱讀</p></div><div className="signal-score"><span>WEEKLY SIGNAL</span><strong>{summary.score}</strong><small>/100</small><em>{midweek ? "週中更新" : "每週更新"}</em></div></section>
    <article className="executive-content">
      <div className="executive-main">
        <p className="standfirst">{summary.standfirst}</p>
        {summary.sections.map(section => <section key={section.label}><span className="number-label">{section.label}</span><h2>{section.title}</h2><p>{section.body}</p><blockquote>台灣建議：{section.recommendation}</blockquote></section>)}
      </div>
      <aside className="executive-aside"><div><span>本期三大趨勢</span><ol>{summary.trends.map(trend => <li key={trend}>{trend}</li>)}</ol></div><div><span>對台灣供應鏈啟示</span><p>{summary.taiwanInsight}</p></div><Link href="/dashboard">開啟互動 Dashboard →</Link><Link className="archive-side-link" href="/executive-summary/archive">查詢歷史摘要 →</Link></aside>
    </article>
  </Shell>;
}
