// ==========================================
// 📁 data.js (コース・単語・TOPIK問題・テストデータモジュール)
// ==========================================

// ------------------------------------------
// 1. 会話レッスン生データ (パイプ区切りフォーマット)
// フォーマット: カテゴリ(C/B/K)|難易度(B/I/A)|Unit番号|韓国語トピック|日本語トピック|A1原文|A1韓訳|A1日訳|B1原文|B1韓訳|B1日訳|A2原文|A2韓訳|A2日訳|B2原文|B2韓訳|B2日訳|単語1|韓1|日1|単語2|韓2|日2|単語3|韓3|日3
// ------------------------------------------
const massiveRawData = `
C|B|1|인사와 안부|挨拶と近況|Hello, how are you today?|안녕하세요, 오늘 어때요?|こんにちは、今日の調子はどう？|I'm doing great. And you?|아주 좋아요. 당신은요?|絶好調です。あなたは？|I'm a bit tired, but good.|약간 피곤하지만 괜찮아요.|少し疲れていますが、元気です。|Make sure to rest later.|나중에 꼭 쉬세요.|後でしっかり休んでね。|how are you|어떻게 지내요|調子はどう|a bit tired|약간 피곤한|少し疲れた|make sure to|반드시 ~하다|必ず〜する
C|B|2|자기소개|自己紹介|Nice to meet you. I'm Alex.|만나서 반가워요. 알렉스입니다.|はじめまして。アレックスです。|I'm Sarah. I'm from Canada.|저는 사라예요. 캐나다에서 왔어요.|私はサラです。カナダから来ました。|Oh, I visited Canada last year.|오, 작년에 캐나다 갔었어요.|あ、昨年カナダに行きました。|Really? I hope you liked it!|정말요? 맘에 들었길 바라요!|本当？気に入ってくれたといいな！|nice to meet you|만나서 반가워요|はじめまして|visited|방문했다|訪れた|last year|작년|昨年
C|B|3|날씨 묻기|天気を尋ねる|Is it going to rain today?|오늘 비가 올까요?|今日雨が降るかな？|Yes, take an umbrella.|네, 우산 챙기세요.|はい、傘を持っていって。|Thanks, I almost forgot it.|고마워요, 하마터면 잊을 뻔했네요.|ありがとう、危うく忘れるところだった。|No problem. Stay dry!|천만에요. 비 맞지 마세요!|どういたしまして。濡れないようにね！|going to rain|비가 올 것이다|雨が降る|take an umbrella|우산을 챙기다|傘を持っていく|almost forgot|하마터면 잊을 뻔한|危うく忘れるところだった
B|B|1|회의 시작|会議の開始|Let's get down to business. Can you hear me?|본론으로 들어갑시다. 제 목소리 들리나요?|本題に入りましょう。聞こえますか？|Yes, we can hear you clearly.|네, 아주 명확하게 잘 들립니다.|はい、はっきりと聞こえます。|Great. Let me share my screen now.|좋습니다. 이제 제 화면을 공유해 드릴게요.|素晴らしい。今画面を共有します。|We can see your presentation slides.|발표 슬라이드가 잘 보입니다.|プレゼンスライドが見えます。|get down to business|본론으로 들어가다|本題に入る|clearly|명확하게|はっきりと|share my screen|화면을 공유하다|画面を共有する
B|B|2|명함 교환|名刺交換|Here is my business card.|제 명함입니다.|私の名刺です。|Thank you. Let me give you mine.|감사합니다. 제 명함도 드릴게요.|ありがとうございます。私の名刺もどうぞ。|It is a pleasure to finally meet you.|마침내 뵙게 되어 기쁩니다.|やっとお会いできて嬉しいです。|Likewise. I look forward to working with you.|저도요. 함께 일하게 되길 고대합니다.|こちらこそ。一緒に働くのを楽しみにしています。|business card|명함|名刺|pleasure|기쁨|喜び|look forward to|~을 고대하다|〜を楽しみにする
`;

// ------------------------------------------
// 2. TOPIK 重要単語データ
// ------------------------------------------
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
// 3. コース＆単語データベースの構築
// ------------------------------------------
window.coursesData = [];
window.vocabDb = [];
let vocabAutoId = 1;

massiveRawData.trim().split('\n').forEach(line => {
    if (!line) return;
    const parts = line.split('|');
    if (parts.length !== 26) return;
    
    const cat = parts[0] === 'C' ? 'casual' : (parts[0] === 'K' ? 'korean' : 'business');
    const lvl = parts[1] === 'B' ? 'beginner' : (parts[1] === 'I' ? 'intermediate' : 'advanced');
    const unit = parseInt(parts[2], 10);
    const id = `${cat}_${lvl}_u${unit}`;
    
    const dialogue = [
        { actor: 'A', en: parts[5], ko: parts[6], ja: parts[7] },
        { actor: 'B', en: parts[8], ko: parts[9], ja: parts[10] },
        { actor: 'A', en: parts[11], ko: parts[12], ja: parts[13] },
        { actor: 'B', en: parts[14], ko: parts[15], ja: parts[16] }
    ];

    const unitVocab = [];
    for (let i = 0; i < 3; i++) {
        const baseIdx = 17 + (i * 3);
        const vItem = {
            id: `v_${vocabAutoId++}`,
            cat,
            level: lvl,
            unit,
            word: parts[baseIdx],
            ko: parts[baseIdx + 1],
            ja: parts[baseIdx + 2]
        };
        unitVocab.push(vItem);
        window.vocabDb.push(vItem);
    }

    window.coursesData.push({
        id,
        cat,
        level: lvl,
        unit,
        topicKo: parts[3],
        topicJa: parts[4],
        dialogue,
        vocab: unitVocab
    });
});

// TOPIK単語を総合単語DBへ追加
topikVocabRaw.forEach((v, idx) => {
    if (!window.vocabDb.some(existing => existing.word === v.word)) {
        window.vocabDb.push({
            id: `v_topik_${idx}`,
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
// 4. TOPIK Ⅰ 模擬試験問題プール (リスニング・リーディング)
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

// ------------------------------------------
// 5. 韓国語タイピングテスト（数字・日付・時間）問題生成プール
// ------------------------------------------
window.testPools = { numbers: [], dates: [], times: [] };

window.initTestPools = function() {
    function numToKo(num) {
        if (num === 0) return '영';
        const units = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
        const positions = ['', '십', '백', '천'];
        let res = '';
        let man = Math.floor(num / 10000);
        let rest = num % 10000;
        
        function parse(n) {
            let str = '';
            let s = n.toString();
            for (let i = 0; i < s.length; i++) {
                let digit = parseInt(s[i], 10);
                let p = s.length - i - 1;
                if (digit > 0) {
                    if (digit !== 1 || p === 0) str += units[digit];
                    str += positions[p];
                }
            }
            return str;
        }
        
        if (man > 0) {
            if (man === 1) res += '만';
            else res += parse(man) + '만';
        }
        if (rest > 0) res += parse(rest);
        return res;
    }

    // 数字問題 (50問)
    let nums = [];
    const baseNums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 20, 30, 40, 50, 100, 1000, 5000, 10000];
    while (nums.length < 50) {
        let n = (nums.length < baseNums.length) ? baseNums[nums.length] : Math.floor(Math.random() * 99999) + 1;
        if (!nums.some(x => x.ja === n.toString())) {
            nums.push({
                ja: n.toString(),
                ko: numToKo(n),
                exp_ko: `숫자 ${n}은(는) 한국어로 '${numToKo(n)}'입니다.`,
                exp_ja: `数字 ${n} は韓国語で「${numToKo(n)}」と言います。`
            });
        }
    }
    window.testPools.numbers = nums;

    // 日付問題 (50問)
    let dates = [];
    while (dates.length < 50) {
        let m = Math.floor(Math.random() * 12) + 1;
        let d = Math.floor(Math.random() * 31) + 1;
        if (m === 2 && d > 28) continue;
        if ((m === 4 || m === 6 || m === 9 || m === 11) && d > 30) continue;
        
        let mStr = numToKo(m) + '월';
        if (m === 6) mStr = '유월';
        if (m === 10) mStr = '시월';
        let dStr = numToKo(d) + '일';
        let id = `${m}月${d}日`;
        
        if (!dates.some(x => x.ja === id)) {
            dates.push({
                ja: id,
                ko: `${mStr} ${dStr}`,
                exp_ko: `한국어로 ${m}월은 '${mStr}', ${d}일은 '${dStr}'로 읽습니다.`,
                exp_ja: `韓国語で ${m}月 は「${mStr}」、${d}日 は「${dStr}」と読みます。`
            });
        }
    }
    window.testPools.dates = dates;

    // 時間問題 (50問)
    let times = [];
    const hours = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열', '열한', '열두'];
    while (times.length < 50) {
        let h = Math.floor(Math.random() * 12) + 1;
        let m = Math.floor(Math.random() * 60);
        let hStr = hours[h] + '시';
        let mStr = m === 0 ? '정각' : numToKo(m) + '분';
        let id = m === 0 ? `${h}時` : `${h}時${m}分`;
        
        if (!times.some(x => x.ja === id)) {
            times.push({
                ja: id,
                ko: `${hStr} ${mStr}`,
                exp_ko: `시간은 고유어 '${hours[h]}시', 분은 한자어 '${m === 0 ? '정각' : numToKo(m) + '분'}'으로 읽습니다.`,
                exp_ja: `時間は固有語「${hours[h]}시」、分は漢字語「${m === 0 ? '정각' : numToKo(m) + '분'}」で読みます。`
            });
        }
    }
    window.testPools.times = times;
};