// ==========================================
// 📁 data.js (語学資格ガイド・CEFR B1〜C2・TOPIK問題・単語データモジュール)
// ==========================================

// ------------------------------------------
// 1. 語学資格試験ガイドデータ (ホーム画面用)
// ------------------------------------------
window.examGuidesData = [
    {
        title: "🇺🇸 英語 CEFRレベル (日本基準)",
        subtitle: "CEFR（ヨーロッパ言語共通参照枠）と日本の主要な英語試験の目安です。",
        items: [
            {
                highlight: "A1〜A2 (基礎レベル)",
                note: "英検: 3級 〜 準2級\nTOEIC: 〜 225点",
                desc: "日常の簡単なやり取りや、身近なトピックの理解。"
            },
            {
                highlight: "B1〜B2 (自立レベル)",
                note: "英検: 2級 〜 準1級\nTOEIC: 550 〜 785点",
                desc: "仕事や旅行での大半の状況に対応。専門分野の議論が可能。"
            },
            {
                highlight: "C1〜C2 (熟練レベル)",
                note: "英検: 1級\nTOEIC: 945点 〜",
                desc: "複雑な文章の理解、流暢かつ自然で正確な自己表現が可能。"
            }
        ]
    },
    {
        title: "🇰🇷 韓国語 TOPIK Ⅰ (1・2級)",
        subtitle: "TOPIK Ⅰは韓国語の初級レベルを評価する試験です。",
        items: [
            {
                highlight: "1級 (必須生存韓国語)",
                note: "自己紹介、買い物、注文など生活に必要な基礎言語。約800語レベル。",
                desc: ""
            },
            {
                highlight: "2級 (日常生活韓国語)",
                note: "郵便局や銀行の利用、電話やお願いなど。約1,500〜2,000語レベル。",
                desc: ""
            },
            {
                isBox: true,
                boxTitle: "試験構成・時間 (合計100分)",
                boxLines: [
                    "🎧 リスニング: 40分 / 30問 / 100点",
                    "📖 リーディング: 60分 / 40問 / 100点"
                ]
            }
        ]
    }
];

// ------------------------------------------
// 2. 英語ビジネス実践カリキュラム (CEFR B1 〜 C2)
// ------------------------------------------
window.cefrCurriculumDb = {
    b1: [
        {
            id: "b1_s1",
            title: "Set 1: 会議のスケジュール調整 (Schedule Conflict)",
            step1: {
                script: "I'm afraid I have a schedule conflict for our meeting tomorrow at 3 PM. Can we push it back to 4 PM?",
                scriptJa: "明日の午後3時の会議に別の予定が重なっていまして。4時に後ろ倒しできますか？",
                mission: "話者のスケジュール変更の依頼に対して、ビジネスで最も自然な応答を選んでください。",
                choices: [
                    { text: "No, I didn't push the button.", ja: "いいえ、私はボタンを押していません。", isCorrect: false },
                    { text: "That works for me. I'll send an updated invite.", ja: "私の方は大丈夫です。更新された招待状をお送りしますね。", isCorrect: true },
                    { text: "The meeting room is on the 4th floor.", ja: "会議室は4階にあります。", isCorrect: false }
                ],
                intent: "「have a schedule conflict（予定が重なる）」と「push it back（時間を後ろにずらす）」というビジネス頻出イディオムを瞬時に聞き取り、承諾する「That works for me」で返答できるかを評価します。"
            },
            step2: {
                mission: "相手に「今週の木曜日に会議を延期できるかお伺いしたいのですが」と丁寧に依頼する英文を組み立ててください。",
                chunks: ["we could", "I was wondering if", "to this Thursday", "push back the meeting"],
                answer: ["I was wondering if", "we could", "push back the meeting", "to this Thursday"],
                meaningJa: "今週の木曜日に会議を延期できるかお伺いしたいのですが。",
                intent: "助動詞を活用した丁寧な依頼表現「I was wondering if we could ~」の語順感覚（チャンク）を体得します。"
            },
            step3: {
                mission: "金曜日の会議に出席できなくなりました。「金曜日の会議に行けません」という意味を、上司や取引先に最もふさわしい丁寧なビジネストーンに変えてください。",
                casual: "I can't go to the meeting on Friday.",
                choices: [
                    { text: "I am not going to the meeting on Friday.", ja: "私は金曜日の会議に行きません。（断定的すぎて失礼な印象）", isCorrect: false },
                    { text: "I don't want to attend the meeting on Friday.", ja: "金曜日の会議に出席したくありません。（感情的・拒絶的）", isCorrect: false },
                    { text: "I won't be able to make it to the meeting on Friday.", ja: "金曜日の会議に出席することが難しそうです。", isCorrect: true }
                ],
                intent: "「can't」の代わりに「won't be able to」で語気を和らげ、「go to」の代わりにネイティブがビジネスで多用する「make it to（都合をつけて出席する）」を使うニュアンスを学びます。"
            }
        },
        {
            id: "b1_s2",
            title: "Set 2: 締め切りの延長相談 (Deadline Extension)",
            step1: {
                script: "Could you possibly have the quarterly report ready by noon tomorrow?",
                scriptJa: "明日の正午までに四半期レポートを仕上げていただくことは可能でしょうか？",
                mission: "上司からの納期確認に対して、少し時間が欲しいときの適切なビジネス応答を選んでください。",
                choices: [
                    { text: "I'm working on it right now, so I should have it on your desk by 11 AM.", ja: "今取り掛かっていますので、午前11時までにはデスクにお届けできるはずです。", isCorrect: true },
                    { text: "Yes, the quarter has twenty-five cents.", ja: "はい、25セント硬貨があります。", isCorrect: false },
                    { text: "I reported it to the police yesterday.", ja: "昨日警察に届け出ました。", isCorrect: false }
                ],
                intent: "「have ~ ready（〜を準備・完成させる）」という使役構造を聞き取り、具体的な完了時刻を添えて安心感を与える応答力を養います。"
            },
            step2: {
                mission: "「明日まで提出期限を延ばしていただけると大変助かります」という丁寧な依頼文を組み立ててください。",
                chunks: ["if we could", "until tomorrow", "I'd really appreciate it", "extend the deadline"],
                answer: ["I'd really appreciate it", "if we could", "extend the deadline", "until tomorrow"],
                meaningJa: "明日まで提出期限を延ばしていただけると大変助かります。",
                intent: "「I'd really appreciate it if ~（〜していただけると大変感謝します）」という感謝を先出しするビジネス定番構文を身につけます。"
            },
            step3: {
                mission: "資料の確認を急いでほしいとき、「早くこれを見て」というカジュアルな表現を丁寧なビジネス表現にアップグレードしてください。",
                casual: "Look at this file quickly.",
                choices: [
                    { text: "You must read this file right now.", ja: "今すぐこのファイルを読まなければなりません。（命令調）", isCorrect: false },
                    { text: "Could you please review this document at your earliest convenience?", ja: "お手すきの際にできるだけ早くこの書類をご確認いただけますでしょうか？", isCorrect: true },
                    { text: "See this paper fast, please.", ja: "この紙を速く見てください。（不自然な直訳）", isCorrect: false }
                ],
                intent: "「look at」を「review（精査・確認する）」へ、「quickly」を「at your earliest convenience（ご都合のつき次第お早めに）」へ洗練させます。"
            }
        }
    ],
    b2: [
        {
            id: "b2_s1",
            title: "Set 1: プロジェクトの進捗遅延と対策 (Project Delay & Mitigation)",
            step1: {
                script: "We've hit a minor snag with the software integration. It might delay the launch by a couple of days.",
                scriptJa: "ソフトウェアの統合でちょっとした問題が発生しまして。リリースが2、3日遅れるかもしれません。",
                mission: "担当者からのトラブル報告に対して、プロジェクトマネージャーとして最も建設的な応答を選んでください。",
                choices: [
                    { text: "Thanks for the heads-up. Let's touch base this afternoon to discuss a workaround.", ja: "事前の共有ありがとう。今日の午後にでも連絡を取り合って回避策を話し合いましょう。", isCorrect: true },
                    { text: "I didn't hit anything with my car.", ja: "車で何もぶつけていませんよ。", isCorrect: false },
                    { text: "Let's launch the rocket next month.", ja: "来月ロケットを打ち上げましょう。", isCorrect: false }
                ],
                intent: "「hit a snag（暗礁に乗り上げる・問題が起きる）」を理解し、「heads-up（事前報告）」「touch base（連絡を取り合う）」「workaround（回避策）」といった実務ボキャブラリーで即応します。"
            },
            step2: {
                mission: "「追加費用が発生しない限り、その提案に同意します」という条件付きの合意文を組み立ててください。",
                chunks: ["there are no", "We are on board", "additional costs", "with the proposal provided that"],
                answer: ["We are on board", "with the proposal provided that", "there are no", "additional costs"],
                meaningJa: "追加費用が発生しないという条件で、その提案に賛成です。",
                intent: "「be on board with ~（〜に賛成・参画する）」と接続詞句「provided that ~（〜という条件で）」の論理的な語順を習得します。"
            },
            step3: {
                mission: "「その案は予算オーバーだから無理です」という直接的な拒絶を、交渉を壊さないビジネストーンにアップグレードしてください。",
                casual: "We can't do that because it's too expensive.",
                choices: [
                    { text: "Your price is way too high for us.", ja: "あなたの価格は私たちには高すぎます。（角が立つ表現）", isCorrect: false },
                    { text: "That option isn't feasible given our current budget constraints.", ja: "現在の予算の制約を考慮すると、その選択肢は実現が難しい状況です。", isCorrect: true },
                    { text: "We don't have money to buy that.", ja: "それを買うお金がありません。（稚拙な表現）", isCorrect: false }
                ],
                intent: "「can't do」を「isn't feasible（実現可能ではない）」に、「too expensive」を「given our current budget constraints（現在の予算制約を踏まえると）」へ格上げします。"
            }
        }
    ],
    c1: [
        {
            id: "c1_s1",
            title: "Set 1: 契約条件の再交渉と妥協点 (Contract Renegotiation)",
            step1: {
                script: "While we value our long-standing partnership, we're struggling to absorb the rising logistics costs without adjusting our pricing tiers.",
                scriptJa: "長年のパートナーシップは重視しておりますが、価格帯を調整せずに上昇し続ける物流コストを吸収するのは厳しい状況です。",
                mission: "取引先からの値上げ打診に対して、交渉の余地を残しつつ冷静に応じる発言を選んでください。",
                choices: [
                    { text: "I understand the market pressures you're facing. Let's review the volume commitments to see where we can find middle ground.", ja: "御社が直面している市場の圧力は理解いたします。妥協点を見出せるよう、取引量の確約条件を見直してみましょう。", isCorrect: true },
                    { text: "Logically speaking, the tier is completely absorbed.", ja: "論理的に言えば、その層は完全に吸収されています。", isCorrect: false },
                    { text: "Please don't stand on the partner's ship.", ja: "パートナーの船の上に立たないでください。", isCorrect: false }
                ],
                intent: "「absorb costs（コストを吸収する）」という財務・商談表現を聞き取り、「find middle ground（妥協点・折衷案を探る）」という高度な交渉フレーズで返す力を測ります。"
            },
            step2: {
                mission: "「双方にとって有益な合意に達することを確信しております」という洗練された交渉の締めくくり文を組み立ててください。",
                chunks: ["we can reach", "I am confident that", "mutually beneficial agreement", "a"],
                answer: ["I am confident that", "we can reach", "a", "mutually beneficial agreement"],
                meaningJa: "双方にとって有益な合意に達することができると確信しております。",
                intent: "コロケーション「reach a mutually beneficial agreement（互恵的な合意に達する）」を自然な語順で出力できるようにします。"
            },
            step3: {
                mission: "「契約書にサインする前に、その細かい部分をちゃんと確認したい」を、法務・役員レベルの表現にアップグレードしてください。",
                casual: "I want to check the small details before I sign the contract.",
                choices: [
                    { text: "Let me look closely at the tiny words before signing.", ja: "サインする前に小さな文字を近くで見させてください。（幼稚な表現）", isCorrect: false },
                    { text: "I'd like to scrutinize the fine print prior to executing the agreement.", ja: "契約を締結する前に、細則（契約条項）を精査させていただきたいと存じます。", isCorrect: true },
                    { text: "I will check everything because I don't trust this paper.", ja: "この書類を信用していないので全て確認します。（敵対的）", isCorrect: false }
                ],
                intent: "「check」→「scrutinize（精査する）」、「small details」→「fine print（契約書の細則）」、「sign the contract」→「execute the agreement（契約を締結する）」というC1レベルの語彙置換を習得します。"
            }
        }
    ],
    c2: [
        {
            id: "c2_s1",
            title: "Set 1: 取締役会での戦略的ピボットとリスク説明 (Boardroom Strategic Pivot)",
            step1: {
                script: "Given the impending regulatory headwinds in the European market, pivoting our capital allocation toward APAC seems not just prudent, but imperative.",
                scriptJa: "欧州市場における差し迫った規制の逆風を踏まえると、資本配分をアジア太平洋地域へ転換することは、単に賢明であるだけでなく不可欠であると思われます。",
                mission: "経営会議での戦略転換の提言に対し、多角的な視点から議論を深める応答を選んでください。",
                choices: [
                    { text: "I concur with the strategic rationale, though we must ensure we don't overextend our operational bandwidth during the transition.", ja: "その戦略的根拠には同意しますが、移行期間中に我々の業務キャパシティを過度に広げすぎないよう留意する必要があります。", isCorrect: true },
                    { text: "The wind in Europe is blowing too hard for our capital.", ja: "ヨーロッパの風は私たちの資本にとって強すぎます。", isCorrect: false },
                    { text: "Yes, let's pivot the table to face the other direction.", ja: "はい、テーブルを回転させて反対方向を向けましょう。", isCorrect: false }
                ],
                intent: "「regulatory headwinds（規制の逆風）」「imperative（不可欠な）」といった抽象度の高い経済語彙を即座に処理し、「concur（同意する）」「overextend operational bandwidth（業務許容範囲を過度に広げる）」で応じるネイティブ同等レベルの運用力を試します。"
            },
            step2: {
                mission: "「短期的な変動を乗り切りつつ、長期的な株主価値を最大化することに引き続き注力します」というIR・経営声明文を組み立ててください。",
                chunks: ["maximizing long-term shareholder value", "We remain committed to", "short-term volatility", "while navigating"],
                answer: ["We remain committed to", "maximizing long-term shareholder value", "while navigating", "short-term volatility"],
                meaningJa: "短期的な市場の変動を乗り切りつつ、長期的な株主価値の最大化に引き続き尽力いたします。",
                intent: "「remain committed to + 動名詞」と「navigate volatility（変動を乗り切る）」というエグゼクティブ特有の修辞構造を定着させます。"
            },
            step3: {
                mission: "「そのやり方は前にも失敗したから、もうやめたほうがいい」を、役員会議で反論角を立てずに軌道修正を促す表現にアップグレードしてください。",
                casual: "That way failed before, so we should stop doing it.",
                choices: [
                    { text: "We failed last time, so doing it again is a bad idea.", ja: "前回失敗したので、またやるのは悪い考えです。（単調・批判的）", isCorrect: false },
                    { text: "Historical precedent suggests that approach yields diminishing returns; perhaps we should recalibrate our strategy.", ja: "過去の前例からするとそのアプローチは収穫逓減（効果の減少）を招く傾向にあります。戦略を再調整すべきかもしれません。", isCorrect: true },
                    { text: "Stop doing that old method immediately.", ja: "その古いやり方を直ちにやめなさい。（高圧的）", isCorrect: false }
                ],
                intent: "「failed before」を「Historical precedent suggests ~ yields diminishing returns（過去の前例は収穫逓減を示唆している）」へ、「stop doing it」を「recalibrate our strategy（戦略を再調整する）」へと昇華させるC2レベルの修辞技法を学びます。"
            }
        }
    ]
};
// ------------------------------------------
// 3. 単語マスターデータ (英語ビジネス重要表現 & TOPIK 重要単語)
// ------------------------------------------
const englishBusinessVocabRaw = [
    { level: "b1", unit: 1, word: "schedule conflict", ko: "일정 중복", ja: "予定の重複・スケジュール衝突" },
    { level: "b1", unit: 1, word: "push back", ko: "뒤로 미루다, 연기하다", ja: "後ろ倒しにする・延期する" },
    { level: "b1", unit: 1, word: "make it to ~", ko: "~에 참석하다", ja: "（都合をつけて）〜に出席する" },
    { level: "b1", unit: 2, word: "extend the deadline", ko: "마감 기한을 연장하다", ja: "締め切りを延長する" },
    { level: "b1", unit: 2, word: "at your earliest convenience", ko: "가능한 한 빨리, 편하실 때 즉시", ja: "ご都合のつき次第お早めに" },
    { level: "b2", unit: 1, word: "hit a snag", ko: "예상치 못한 난관에 부딪히다", ja: "予期せぬ問題・暗礁に乗り上げる" },
    { level: "b2", unit: 1, word: "workaround", ko: "우회책, 임시 해결책", ja: "回避策・代替手段" },
    { level: "b2", unit: 1, word: "budget constraints", ko: "예산 제약", ja: "予算の制約" },
    { level: "c1", unit: 1, word: "find middle ground", ko: "타협점을 찾다", ja: "妥協点・折衷案を見出す" },
    { level: "c1", unit: 1, word: "mutually beneficial", ko: "상호 이익이 되는", ja: "双方にとって有益な・互恵的な" },
    { level: "c1", unit: 1, word: "scrutinize the fine print", ko: "세부 조항을 면밀히 검토하다", ja: "契約書の細則を精査する" },
    { level: "c2", unit: 1, word: "regulatory headwinds", ko: "규제라는 역풍", ja: "規制強化による逆風" },
    { level: "c2", unit: 1, word: "diminishing returns", ko: "수확 체감 (투입 대비 효과 감소)", ja: "収穫逓減（投入に見合う効果の減少）" },
    { level: "c2", unit: 1, word: "recalibrate", ko: "재조정하다", ja: "（戦略・方針などを）再調整する" }
];

const topikVocabRaw = [
    { word: "처음 뵙겠습니다", ko: "처음 뵙겠습니다", ja: "はじめまして" },
    { word: "우체국", ko: "우체국", ja: "郵便局" },
    { word: "약국", ko: "약국", ja: "薬局" },
    { word: "은행", ko: "은행", ja: "銀行" },
    { word: "식당", ko: "식당", ja: "食堂" },
    { word: "감기약", ko: "감기약", ja: "風邪薬" },
    { word: "소화제", ko: "소화제", ja: "消化剤" }
];

// ------------------------------------------
// 4. データベース構築処理 (HTML側の総合単語帳・進行率計算と連動)
// ------------------------------------------
window.coursesData = [];
window.vocabDb = [];

// 英語ビジネス単語を総合単語帳DBへ登録
englishBusinessVocabRaw.forEach((v, idx) => {
    window.vocabDb.push({
        id: `v_eng_${idx + 1}`,
        cat: 'business',
        level: v.level,
        unit: v.unit,
        word: v.word,
        ko: v.ko,
        ja: v.ja,
        isTopik: false
    });
});

// TOPIK単語を総合単語帳DBへ登録
topikVocabRaw.forEach((v, idx) => {
    if (!window.vocabDb.some(existing => existing.word === v.word)) {
        window.vocabDb.push({
            id: `v_topik_${idx + 1}`,
            cat: 'korean',
            level: 'beginner',
            unit: 'TOPIK',
            word: v.word,
            ko: v.ko,
            ja: v.ja,
            isTopik: true
        });
    }
});

// ------------------------------------------
// 5. TOPIK Ⅰ 模擬試験問題プール (リスニング・リーディング)
// ------------------------------------------
window.listeningPool = [
    {
        "id": "t_l_1",
        "domain": "1. 続く言葉を選ぶ",
        "question": "【듣기1번】다음을 듣고 다음에 나올 말을 고르세요.\n\n안녕하세요. 처음 뵙겠습니다 ___________________________",
        "choices": [
            "네, 안녕히 가세요.",
            "네, 처음 뵙겠습니다.",
            "아니요, 괜찮습니다.",
            "아니요, 처음이 아닙니다."
        ],
        "answer": 2,
        "explanation": "【解説】\n正解は「2.」です。\n男性が「처음 뵙겠습니다 (はじめまして)」と挨拶したので、女性も「네, 처음 뵙겠습니다 (はい、はじめまして)」と答えるのが自然な会話の流れです。"
    }
];

window.readingPool = [
    {
        "id": "t_r_1",
        "domain": "3. 実用文の理解",
        "question": "【読解 1番】 次の案内文を見て、ここはどこか選んでください。\n\n| 🏥 스마일 건강 |\n| :---: |\n| 평일: 09:00 ~ 18:00<br>주말: 쉽니다<br><br>※ 감기약, 소화제 있습니다. |",
        "choices": [
            "우체국",
            "약국",
            "은행",
            "식당"
        ],
        "answer": 2,
        "explanation": "【解説】\n正解は「2.」です。\n案内文に「감기약 (風邪薬)」や「소화제 (消化剤)」とあるため、ここが薬局(약국)であることがわかります。"
    }
];
