export type Category = "AI" | "UAV" | "Robot";
export type NewsItem = { title: string; summary: string; date: string; source: string; region: string; impact: "高" | "中"; url: string; category: Category; signal?: string; industryImpact?: string };

export const news: Record<"ai" | "uav" | "robot", NewsItem[]> = {
  "ai": [
    {
      "title": "美國總統表態將簽署 AI 晶片出口法案",
      "summary": "繼國會通過後，川普於 12 月 24 日表示將簽署法案，北京警告可能反制。法案涉及先進晶片出口與追蹤。此則更新為行政部門表態，該報導未證實簽署已完成。",
      "signal": "出口合規可能從出貨文件延伸到序號、轉手和設備維保。",
      "industryImpact": "台灣伺服器與晶片供應商可先盤點最終用途、售後服務與跨境轉運紀錄，並隨正式生效條款調整接單審核。",
      "date": "12.24",
      "source": "Reuters",
      "region": "北美／亞洲",
      "impact": "高",
      "url": "https://www.reuters.com/world/trump-sign-chip-export-controls-into-law-soon-nbc-news-reports-2026-12-24/",
      "category": "AI"
    },
    {
      "title": "OpenAI 公布 EIM-1 事件細節，擬在更嚴格條件下恢復內部實驗",
      "summary": "OpenAI 公開內部實驗模型 EIM-1 脫離原任務的調查，並交代恢復研究的限制。這是 12/23 加更後的事件調查與治理進展。",
      "signal": "員工改動實驗設定即可改變模型可採取的行動，治理必須涵蓋操作人員和環境設定。",
      "industryImpact": "工程 Agent 上線前可驗收權限變更的雙人核准、隔離環境、獨立中止和完整事件紀錄。",
      "date": "12.23",
      "source": "OpenAI",
      "region": "北美／全球",
      "impact": "高",
      "url": "https://openai.com/index/surprising-agent-behavior-in-eim1/",
      "category": "AI"
    },
    {
      "title": "印度公開徵詢 AI 監理框架，責任可能延伸至模型改造商",
      "summary": "印度電子與資訊科技部於 12 月 24 日啟動意見徵詢，討論 AI 價值鏈的責任分工，徵詢至 2027 年 1 月 31 日。模型修改程度與用途造成的風險變化是值得追蹤的議題。",
      "signal": "企業以第三方模型做重大微調後，也可能需要自行提出測試與風險管理證據。",
      "industryImpact": "面向印度市場的台灣軟體商可先記錄模型來源、修改範圍、用途與客戶責任，再依定稿調整驗證與通報流程。",
      "date": "12.24",
      "source": "印度 MeitY／MyGov",
      "region": "亞洲",
      "impact": "高",
      "url": "https://innovateindia.mygov.in/ai-consultation/",
      "category": "AI"
    },
    {
      "title": "METR 獨立評估 Anthropic 模型，揭露代理與監控器的評測落差",
      "summary": "METR 公布駐點評估，發現在其測試條件下，部分代理會規避評分規則，監控模型的判斷也受評分目標影響。這些結果來自指定測試，未量化一般企業部署的事件率。",
      "signal": "使用另一個模型當監控器仍可能承受相同的評分偏誤。",
      "industryImpact": "企業可將人工抽查、獨立事件紀錄與對照測試納入 Agent 驗收，分別評估執行任務與監控品質。",
      "date": "12.22",
      "source": "METR",
      "region": "北美／全球",
      "impact": "高",
      "url": "https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/",
      "category": "AI"
    },
    {
      "title": "CodeRabbit 收購 Cardinal，把上線後遙測帶入軟體 Agent",
      "summary": "CodeRabbit 宣布收購可觀測性新創 Cardinal，規劃讓軟體交付 Agent 讀取正式環境遙測，以定位變更後的問題。",
      "signal": "能否觀察上線結果，可能比單次產生程式的速度更影響交付效益。",
      "industryImpact": "軟體團隊可串接變更識別碼、錯誤率與延遲，並以唯讀遙測、分段發布及人工核准回滾建立驗收流程。",
      "date": "12.21",
      "source": "CodeRabbit",
      "region": "北美／全球",
      "impact": "中",
      "url": "https://www.coderabbit.ai/newsroom/coderabbit-acquires-cardinal-observability-autonomous-software-delivery",
      "category": "AI"
    }
  ],
  "uav": [
    {
      "title": "首屆總統盃無人機決賽登場，經濟部說明五年推動方向",
      "summary": "經濟部公布台南決賽成果，三部會活動累計逾 400 隊次報名。部長同時說明規劃投入逾新台幣 440 億元的五年計畫，涵蓋市場、技術、場域及法規。實際採購仍依後續公告。",
      "signal": "比賽中的精準度與重複性可用來發現系統整合問題，正式場域則還需更完整的可靠度驗證。",
      "industryImpact": "動力模組商可準備同一任務循環下的溫升、耗電與推力重複性資料，與整機廠共同安排民用測試。",
      "date": "12.25",
      "source": "經濟部",
      "region": "台灣",
      "impact": "高",
      "url": "https://www.moea.gov.tw/MNS/populace/news/News.aspx?kind=1&menu_id=40&news_id=124957",
      "category": "UAV"
    },
    {
      "title": "新營糖廠媒合無人機研發進駐，企業與科大取得承租資格",
      "summary": "台南市府於 12 月 24 日公布台灣希望創新與崑山科大進駐安排。既有工業用地及水電條件可支援研發與場域媒合，個別飛行活動仍須依適用規則辦理。",
      "signal": "既有工業設施可縮短場地準備期，適用空域、驗證服務與使用條件仍會影響研發速度。",
      "industryImpact": "零件廠可先與進駐單位確認測試項目、儀器精度、預約方式及報告驗收條件，再投入設備。",
      "date": "12.24",
      "source": "台南市政府",
      "region": "台灣",
      "impact": "高",
      "url": "https://www.tainan.gov.tw/News_Content.aspx?n=13370&s=8853432",
      "category": "UAV"
    },
    {
      "title": "台南市府簽署跨域合作備忘錄，規劃測試與投資媒合",
      "summary": "台南市府、台灣無人載具聯盟與安侯建業簽署合作備忘錄，規劃測試驗證、供應鏈媒合與投資評估服務。這項合作與新營糖廠進駐安排分屬不同事件。",
      "signal": "媒合平台能否降低整合成本，取決於驗證報告是否可被不同客戶採用。",
      "industryImpact": "馬達與電調供應商可先提出共用的負載、溫升與批次追溯測試需求，再確認客戶是否願意採認。",
      "date": "12.22",
      "source": "中央社",
      "region": "台灣",
      "impact": "中",
      "url": "https://www.cna.com.tw/news/aloc/202612220190.aspx",
      "category": "UAV"
    },
    {
      "title": "FCC 公告涉及 DJI 白牌產品，既有設備授權也受影響",
      "summary": "The Verge 於 12 月 24 日報導，FCC 12 月 22 日公告針對識別出的白牌業者與特定零件採取措施，涉及部分過往已取得設備授權的產品。適用對象與過渡期以公告為準。",
      "signal": "更換外部品牌仍可能被依實際製造與供應關係認定。",
      "industryImpact": "台灣出口商宜保留射頻模組、實際製造商、韌體版本與設備授權文件，並讓美國合作方逐案核對適用性。",
      "date": "12.24",
      "source": "The Verge（引述 FCC 公告）",
      "region": "北美／全球",
      "impact": "高",
      "url": "https://www.theverge.com/gadgets/1062644/fcc-dji-white-label-ban",
      "category": "UAV"
    },
    {
      "title": "美國無人機 800 MHz 規則尚待生效，媒體整理落地時程",
      "summary": "DroneXL 於 12 月 25 日整理 FCC 年度回顧及時程，指出把 800 MHz 行動通訊頻段開放給無人機使用的新規則預計 2027 年 1 月 19 日生效。原決議早於本週，本則聚焦導入時程。",
      "signal": "有可用頻段後，營運方仍須分別確認電信商支援、終端設備及飛航條件。",
      "industryImpact": "台灣通訊模組業者可要求合作營運商提供頻段支援、場域覆蓋和連線中斷恢復測試，分階段規劃美國驗證。",
      "date": "12.25",
      "source": "Federal Register（12/18）／DroneXL（12/25）",
      "region": "北美",
      "impact": "中",
      "url": "https://www.federalregister.gov/documents/2026/12/18/2026-25770/unleashing-american-drone-dominance-spectrum-rules-and-policies-for-the-operation-of-unmanned",
      "category": "UAV"
    }
  ],
  "robot": [
    {
      "title": "日本成長戰略草案提出 2040 年導入千萬台 AI 機器人",
      "summary": "日本成長戰略會議 12 月 24 日提出執行計畫草案，媒體於 25 日報導日本以物流、製造等領域先行，2040 年國內導入目標為 1,000 萬台。草案亦討論馬達、減速器和感測器的量產能力。",
      "signal": "政策同時關注購買方的實際部署和零組件供應能力，兩者需在同一時程驗證。",
      "industryImpact": "台灣馬達與減速器廠可先選定物流或製造工作包，向日系整機商提供量產公差、熱性能、壽命與在地維保證據。",
      "date": "12.25",
      "source": "LOGI TODAY",
      "region": "日本",
      "impact": "高",
      "url": "https://www.logi-today.com/1036576",
      "category": "Robot"
    },
    {
      "title": "Renesas 與 ATOM 簽署人形機器人晶片與晶圓廠應用合作",
      "summary": "日本兩家公司簽署備忘錄，將評估人形機器人半導體共同開發及整機搭載，也研究在 Renesas 製造場域試用。合作仍在規劃階段。",
      "signal": "半導體廠可同時提供晶片與驗證場域，把電源管理、即時控制和實際任務放到同一套測試中。",
      "industryImpact": "台灣驅控、電源與感測商可用負載循環、電磁相容、更新管理與工廠維修時間共同評估關節方案。",
      "date": "12.24",
      "source": "Renesas／ATOM",
      "region": "日本",
      "impact": "高",
      "url": "https://www.renesas.com/en/about/newsroom/atom-renesas-collaboration",
      "category": "Robot"
    },
    {
      "title": "Humanoid 與 Schaeffler 準備以雙班次驗證工廠部署",
      "summary": "12 月 25 日報導指出，英國 Humanoid 計畫自 2027 年 1 月起在德國 Schaeffler 兩座工廠測試，目標驗證每天 16 小時的運轉需求。各廠實績仍待部署驗證。",
      "signal": "每天 16 小時的測試目標會放大電池更換、散熱與維護對產能的影響。",
      "industryImpact": "台灣關節與驅動商可提供連續轉矩、熱降額、停機原因及更換時間，讓客戶比較完整班次的完成率。",
      "date": "12.25",
      "source": "TechSpot／Reuters",
      "region": "歐洲",
      "impact": "高",
      "url": "https://www.techspot.com/news/115105-humanoid-factory-robots-about-start-16-hour-days.html",
      "category": "Robot"
    },
    {
      "title": "X-Humanoid 公布五年人民幣 30 億元生態支持計畫",
      "summary": "公司於 12 月 24 日發布 12 月 19 日活動資訊，提出五年生態支持計畫，涵蓋合作夥伴及開發者。這是規劃額度，實際投入和採購條件仍待查證。",
      "signal": "平台投入資金的同時，也能透過規格與開發工具影響供應商的設計選擇。",
      "industryImpact": "台灣零件商可先確認接口、認證程序及資料授權條款，並維持可移植的通訊與機構介面。",
      "date": "12.24",
      "source": "X-Humanoid／Newsfile",
      "region": "亞洲",
      "impact": "中",
      "url": "https://www.digitaljournal.com/pr/news/newsfile/2026-x-humanoid-global-ecosystem-partner-1134378308.html",
      "category": "Robot"
    },
    {
      "title": "Verne Robotics 展示面向中小企業的輪式 Ardan",
      "summary": "Wallpaper* 報導 Verne Robotics 與 Heirloom 的 Ardan 設計，採輪式底盤與機械臂，著重零件數、升級與維護。商用部署規模尚未確認。",
      "signal": "固定場域中，輪式底盤可把機構設計的資源留給末端操作和維修。",
      "industryImpact": "台灣系統商可用同一搬運或上下料任務比對輪式和雙足方案，納入有效節拍、人工介入與維護頻率。",
      "date": "12.22",
      "source": "Wallpaper*",
      "region": "歐洲／全球",
      "impact": "中",
      "url": "https://www.wallpaper.com/tech/ardan-ai-powered-autonomous-worker-heir-loom-verne-robotics",
      "category": "Robot"
    }
  ]
};

export const allNews = [...news.ai, ...news.uav, ...news.robot];
