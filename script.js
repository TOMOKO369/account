const database = [
    {
        keywords: ["プリント", "コピー", "印刷", "名刺", "チラシ", "ポスター"],
        results: [
            {
                title: "消耗品費",
                desc: "少額の印刷代やコピー代は消耗品費として処理します。",
                note: "※金額が大きい場合や、広告目的のチラシ・ポスターは「広告宣伝費」になることがあります。",
                entry: "（借）消耗品費　XXX　（貸）現金　XXX"
            },
            {
                title: "広告宣伝費",
                desc: "不特定多数に向けたチラシやパンフレットの作成費用。",
                entry: "（借）広告宣伝費　XXX　（貸）普通預金　XXX"
            }
        ]
    },
    {
        keywords: ["文房具", "ボールペン", "ノート", "ファイル", "ハサミ", "事務用品", "机", "椅子"],
        results: [
            {
                title: "消耗品費",
                desc: "事務で使用する文房具や、耐用年数1年未満または10万円未満の備品。",
                note: "「事務用品費」という科目を別途設けて管理する場合もあります。",
                entry: "（借）消耗品費　XXX　（貸）現金　XXX"
            }
        ]
    },
    {
        keywords: ["カフェ", "コーヒー", "喫茶代", "お茶", "ランチ", "食事", "飲み会", "接待", "土産", "手土産", "お中元", "お歳暮", "ゴルフ"],
        results: [
            {
                title: "会議費",
                desc: "社内や取引先との打ち合わせに伴う飲食代（通常、一人当たり5,000円以下）。",
                note: "※議事録や参加者の記録を残しておくと税務調査で安心です。",
                entry: "（借）会議費　XXX　（貸）現金　XXX"
            },
            {
                title: "接待交際費",
                desc: "取引先の接待や、親睦を深めるための飲食・贈答費用。",
                note: "※個人事業主は全額経費、法人は資本金により損金算入限度額があります。",
                entry: "（借）接待交際費　XXX　（貸）現金　XXX"
            },
            {
                title: "福利厚生費",
                desc: "従業員全員を対象とした慰安旅行や忘年会、残業食事代など。",
                note: "※特定の役員のみ等は不可。全従業員対象が基本要件。",
                entry: "（借）福利厚生費　XXX　（貸）現金　XXX"
            }
        ]
    },
    {
        keywords: ["ガソリン", "軽油", "給油", "車検", "タイヤ", "修理", "オイル交換", "洗車", "コインパーキング", "駐車場", "ＥＴＣ", "高速"],
        results: [
            {
                title: "車両費",
                desc: "ガソリン代、車検代、修理代など、自動車の維持管理にかかる費用。",
                note: "※ガソリン代を「燃料費」や「旅費交通費」とする場合もあります。",
                entry: "（借）車両費　XXX　（貸）現金　XXX"
            },
            {
                title: "旅費交通費",
                desc: "高速道路料金やコインパーキング代、業務上の移動に伴うガソリン代。",
                entry: "（借）旅費交通費　XXX　（貸）現金　XXX"
            }
        ]
    },
    {
        keywords: ["電車", "バス", "タクシー", "新幹線", "飛行機", "ホテル", "宿泊", "出張", "定期券", "suica", "pasmo"],
        results: [
            {
                title: "旅費交通費",
                desc: "業務のための移動にかかった交通費や宿泊費。",
                note: "※出張手当などもここに含まれます。",
                entry: "（借）旅費交通費　XXX　（貸）現金　XXX"
            }
        ]
    },
    {
        keywords: ["切手", "ハガキ", "電話", "携帯", "スマホ", "インターネット", "wifi", "プロバイダ", "サーバー", "ドメイン", "クラウド", "送料", "宅急便", "郵便", "郵送"],
        results: [
            {
                title: "通信費",
                desc: "電話代、インターネット代、切手、ハガキなどの通信手段にかかる費用。",
                note: "※サーバー代やクラウドサービス利用料も通信費が一般的です。",
                entry: "（借）通信費　XXX　（貸）預金　XXX"
            },
            {
                title: "荷造運賃",
                desc: "商品の発送にかかる送料や梱包資材費。",
                note: "※単なる書類送付の切手代は通信費ですが、商品発送は荷造運賃とする場合が多いです。",
                entry: "（借）荷造運賃　XXX　（貸）現金　XXX"
            }
        ]
    },
    {
        keywords: ["電気", "ガス", "水道", "灯油"],
        results: [
            {
                title: "水道光熱費",
                desc: "事務所や店舗の電気代、水道代、ガス代。",
                note: "※自宅兼事務所の場合は、事業使用割合（按分）で経費計上します。",
                entry: "（借）水道光熱費　XXX　（貸）預金　XXX"
            }
        ]
    },
    {
        keywords: ["家賃", "駐車場代（月極）", "管理費", "共益費", "更新料"],
        results: [
            {
                title: "地代家賃",
                desc: "事務所や店舗の家賃、月極駐車場代。",
                note: "※更新料も原則は地代家賃（金額により繰延資産）。",
                entry: "（借）地代家賃　XXX　（貸）預金　XXX"
            }
        ]
    },
    {
        keywords: ["本", "雑誌", "新聞", "専門書", "参考書", "セミナー", "研修", "有料メルマガ", "note"],
        results: [
            {
                title: "新聞図書費",
                desc: "業務に必要な書籍、雑誌、新聞の購入費用。",
                entry: "（借）新聞図書費　XXX　（貸）現金　XXX"
            },
            {
                title: "研修費 (採用教育費)",
                desc: "業務に必要なセミナー参加費や講習費用。",
                note: "※新聞図書費といっしょに管理することもあります。",
                entry: "（借）研修費　XXX　（貸）現金　XXX"
            }
        ]
    },
    {
        keywords: ["パソコン", "ＰＣ", "タブレット", "ソフトウェア", "カメラ", "エアコン", "机"],
        results: [
            {
                title: "消耗品費",
                desc: "取得価額が10万円未満、または使用可能期間が1年未満のもの。",
                entry: "（借）消耗品費　XXX　（貸）現金　XXX"
            },
            {
                title: "工具器具備品 (資産)",
                desc: "10万円以上のパソコンなどは資産計上し、減価償却を行います。",
                note: "※青色申告なら30万円未満は「少額減価償却資産」として一括経費可（特例）。",
                entry: "（借）工具器具備品　XXX　（貸）現金　XXX"
            }
        ]
    },
    {
        keywords: ["印紙", "証紙", "固定資産税", "自動車税", "商工会議所", "組合費"],
        results: [
            {
                title: "租税公課",
                desc: "収入印紙や公的な税金、公的団体の会費など。",
                note: "※所得税や住民税は経費になりません（事業主貸）。",
                entry: "（借）租税公課　XXX　（貸）現金　XXX"
            }
        ]
    },
    {
        keywords: ["振込手数料", "代引き手数料", "事務手数料", "弁護士", "税理士", "社労士"],
        results: [
            {
                title: "支払手数料",
                desc: "銀行の振込手数料や専門家への報酬。",
                entry: "（借）支払手数料　XXX　（貸）預金　XXX"
            }
        ]
    },
    {
        keywords: ["研究", "開発", "試作", "実験", "調査"],
        results: [
            {
                title: "研究開発費",
                desc: "新しい製品や技術の研究、開発にかかる費用。",
                entry: "（借）研究開発費　XXX　（貸）預金　XXX"
            }
        ]
    },
    {
        keywords: ["給料", "給与", "バイト代", "パート代", "残業代", "ボーナス", "賞与"],
        results: [
            {
                title: "給料手当",
                desc: "従業員に支払う給与。",
                entry: "（借）給料手当　XXX　（貸）預金　XXX"
            }
        ]
    },
    {
        keywords: ["外注", "業務委託", "ライター", "デザイナー", "プログラマー"],
        results: [
            {
                title: "外注工賃",
                desc: "外部の事業者に業務を委託した費用。",
                entry: "（借）外注工賃　XXX　（貸）預金　XXX"
            }
        ]
    },
    {
        keywords: ["利息", "ローンの利子"],
        results: [
            {
                title: "支払利息",
                desc: "借入金の返済にかかる利息部分。",
                note: "※元本返済分は経費になりません。",
                entry: "（借）支払利息　XXX　（貸）預金　XXX"
            }
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const suggestionsBox = document.getElementById('suggestions');
    const resultSection = document.getElementById('resultSection');

    // Search Function
    function performSearch() {
        const query = searchInput.value.trim().toLowerCase();
        if (!query) return;

        resultSection.innerHTML = '';
        resultSection.classList.remove('hidden');

        // Find matches
        let matches = [];

        // Direct keyword match
        database.forEach(category => {
            const hasMatch = category.keywords.some(k => query.includes(k) || k.includes(query));
            if (hasMatch) {
                matches.push(...category.results);
            }
        });

        // Remove duplicates based on title
        matches = matches.filter((v, i, a) => a.findIndex(t => t.title === v.title && t.desc === v.desc) === i);

        if (matches.length > 0) {
            matches.forEach(displayResult);
        } else {
            displayNoResult();
        }
    }

    function displayResult(item) {
        const card = document.createElement('div');
        card.className = 'result-card';

        const bokiBadge = item.boki ? `<span class="badge boki">簿記${item.boki}</span>` : '<span class="badge boki">簿記・実務</span>';
        const taxBadge = item.tax ? `<span class="badge tax">${item.tax}</span>` : '<span class="badge tax">経費</span>';

        // Use a class for the note instead of inline styles
        const noteHtml = item.note ? `<p class="note-text"><i class="fas fa-info-circle"></i> ${item.note}</p>` : '';

        card.innerHTML = `
            <div class="result-header">
                <div class="account-title">${item.title}</div>
                <div>${bokiBadge}${taxBadge}</div>
            </div>
            <p class="result-desc">${item.desc}</p>
            ${noteHtml}
            <div class="journal-entry">
                <div class="journal-header">
                    <i class="fas fa-pen-nib"></i> 仕訳例
                </div>
                <div class="journal-row">${item.entry}</div>
            </div>
        `;
        resultSection.appendChild(card);
    }

    function displayNoResult() {
        const div = document.createElement('div');
        div.className = 'result-card';
        div.style.textAlign = 'center';
        div.innerHTML = `
            <h3 style="margin-bottom:1rem; color:#4b5563;">該当する科目が見つかりませんでした</h3>
            <p style="color:#9ca3af;">キーワードを変えて試してみてください。（例：ランチ → 食事、ＰＣ → パソコン）</p>
        `;
        resultSection.appendChild(div);
    }

    // Event Listeners
    searchBtn.addEventListener('click', performSearch);

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });

    // Simple Suggestion Logic (Optional enhancement)
    searchInput.addEventListener('input', (e) => {
        // Can add autocomplete here later if needed
    });
});
