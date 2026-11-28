/* 52Hz - LOST FREQUENCY · download site · 외부 서버/추적 없음 */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  /* ───────── 설정 (여기만 고치면 돼요) ───────── */
  var CONFIG = {
    version: "v1.0",                                   // 버전 표기 (자리)
    files: {
      win: { file: "https://github.com/kjwinfp4001-create/52hz--/releases/download/V1.0/Windows.zip", name: "52hz-외로운 바다위 고래(윈도우).zip", size: "30.3 MB" },
      mac: { file: "https://github.com/kjwinfp4001-create/52hz--/releases/download/V1.0/mac.zip", name: "52hz-외로운 바다위 고래(맥버전).zip", size: "" }
    },
    repo: "kjwinfp4001-create/52hz--",
    creator: "김지원",                             // 푸터 제작자 (자리)
    contact: "mailto:o52hz.whale10@gmail.com",                                      // 푸터 문의 링크 (자리)
    screenshotDir: "assets/screenshots/"               // shot-01.png, shot-02.jpg ... 순서대로 자동 인식
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ───────── 번역 ───────── */
  var TEXT = { ko: {} };
  var KO_DYN = {
    "hero.os": "{os} 감지됨 · 실행 방법 보기",
    "dl.s1": "고래가 부르는 중…", "dl.s2": "주파수를 맞추는 중…", "dl.s3": "52Hz 수신 완료! 내려받는 중",
    "dl.done": "내려받기를 시작했어요. 고래가 답했어요.",
    "copied": "복사됨", "copyfail": "복사 실패",
    "shots.ph": "스크린샷 자리", "shots.n": "스크린샷 {n}",
    "shots.alt.1": "52Hz 로고와 메뉴가 보이는 타이틀 화면",
    "shots.alt.2": "스테이지 1, 맑은 푸른 바다의 진주와 토네이도",
    "shots.alt.3": "스테이지 2, 보랏빛 심해의 그물과 진주",
    "shots.alt.4": "스테이지 3, 어둠의 해초 숲과 기뢰",
    "shots.alt.5": "스테이지 4, 크라켄의 둥지의 그물과 붉은 진주",
    "shots.alt.6": "조작 방법 화면",
    "meta.title": "52Hz - LOST FREQUENCY | 다운로드",
    "meta.desc": "외로운 바다 위, 아무도 듣지 못한 주파수. 돌고래와 52Hz 고래의 이야기를 담은 파이썬 Pygame 픽셀 러너 게임을 내려받으세요."
  };
  Object.keys(KO_DYN).forEach(function (k) { TEXT.ko[k] = KO_DYN[k]; });

  TEXT.en = {
    "papers.h": "Research on the 52Hz whale",
    "papers.sub": "Real studies of the 52Hz whale that inspired the game.",
    "papers.view": "View paper",
    "papers.nav": "Research",
    "papers.1.d": "Using the US Navy SOSUS hydrophone network, the team tracked the 52Hz call for 12 years from 1992. No other whale with a similar call was found, and its movements seemed unrelated to other whales.",
    "papers.2.d": "The same team describes how blue, fin and humpback whale calls in the North Pacific vary by season and region. Free to read.",
    "papers.note": "View paper opens the journal site in a new tab. Some papers may be paywalled by the publisher.",
    "trailer.h": "Trailer",
    "trailer.watch": "Watch trailer",
    "deep.alt": "The 52Hz whale swimming",
    "deep.cap": "The whale is still singing today.",
    "nav.label": "Menu",
    "spec.others": "Other whales 10–39Hz",
    "spec.alone": "The lonely whale",
    "outro.up": "Back to top to download ↑",
    "inst.h": "How to run",
    "inst.sub": "We detect your operating system and show its steps first.",
    "s1.t": "Unzip",
    "s1.win": "Right-click the downloaded zip and choose “Extract All”.",
    "s1.mac": "Double-click the downloaded zip to unzip it.",
    "s2.t": "Launch the game",
    "s2.win": "Double-click the .exe file in the folder. If Windows shows a warning, click “More info” → “Run anyway”.",
    "s2.mac": "Open the game file inside the unzipped folder.",
    "faq.a1": "<ul><li>Unzip first. Running the file from inside the zip may not work.</li><li>If Windows SmartScreen blocks it, click “More info” → “Run anyway”.</li><li>If your antivirus blocks it, allow the file as an exception.</li></ul>",
    "faq.q6": "The game won't close, or it's too hard",
    "faq.a6": "<p>If the game won't close, end it in Task Manager (Windows: <kbd class=\"key sm\">Ctrl</kbd> + <kbd class=\"key sm\">Shift</kbd> + <kbd class=\"key sm\">Esc</kbd>) or from the developer window.</p><p>If it's too hard, open the developer window (see the question below) and turn on options such as invincibility.</p>",
    "faq.a5": "<p>For now it's PC only (Windows, macOS). A phone and tablet version will be released later.</p>",
    "skip": "Skip to content", "lang.label": "Language",
    "hero.tag": "On a lonely sea, a frequency no one ever heard",
    "hero.dl": "Get it", "hero.ver": "Version", "hero.size": "File size", "hero.fmt": "Format",
    "hero.mobile": "This is a PC game for now. A mobile version will be released later.",
    "hero.os": "{os} detected · See how to run it",
    "about.h": "About the game",
    "about.p1": "Somewhere in the deep sea, a low call echoes. 52Hz. It sings on a frequency unlike any other whale, so for years it has reached no one.",
    "about.p2": "A small dolphin sets out, drawn to the sound. It gathers five Hz artifacts scattered across the sea, hoping to finally talk with the lonely 52Hz whale.",
    "about.p3": "Dodge obstacles through five stages, and an ending with the 52Hz whale awaits. See it for yourself.",
    "about.s1": "Stages", "about.s2": "Hz artifacts", "about.s3": "Languages",
    "feat.h": "Features",
    "feat.1.t": "Pixel art, drawn in code", "feat.1.d": "The dolphin, the sea, the kraken. Every graphic is drawn pixel by pixel in code, with no image files.",
    "feat.2.t": "A boss and new hazards every stage", "feat.2.d": "Harpoons, tornadoes, jellyfish, sharks, mines, electric eels… each stage brings new obstacles and a new boss.",
    "feat.3.t": "Pearls & artifact powers", "feat.3.d": "Collect pearls between obstacles, clear the stage, and pick an artifact power to grow stronger.",
    "feat.4.t": "5 languages", "feat.4.d": "한국어, English, 日本語, 简体中文, Español. Switch any time in the game.",
    "shots.h": "Screenshots", "shots.hint": "Click a screenshot to enlarge it.", "shots.prev": "Previous", "shots.next": "Next", "shots.close": "Close",
    "shots.ph": "Screenshot placeholder", "shots.n": "Screenshot {n}",
    "shots.alt.1": "Title screen with the 52Hz logo and menu",
    "shots.alt.2": "Stage 1, a clear blue sea with pearls and a tornado",
    "shots.alt.3": "Stage 2, the purple deep sea with a net and pearls",
    "shots.alt.4": "Stage 3, a dark kelp forest with a sea mine",
    "shots.alt.5": "Stage 4, the Kraken's lair with a net and red pearls",
    "shots.alt.6": "The controls screen", "inst.tabs": "Operating system", "inst.auto": "Auto-detected",
    "s4.t": "Controls", "s4.d": "Swim with your keyboard.",
    "ctl.jump": "Jump (breathe at the surface)", "ctl.down": "Dive down (↑ / W from below = back to mid-sea)", "ctl.dash": "Dash (brief invincibility)",
    "ctl.talk": "Advance dialogue · choose in menus (clicking works too)", "ctl.pause": "Pause (skip in cutscenes)", "ctl.full": "Fullscreen",
    "ctl.tip": "If the breath gauge hits 0, it's game over. Jump up to the surface now and then to breathe.",
    "copy": "Copy", "copied": "Copied", "copyfail": "Copy failed",
    "faq.h": "FAQ",
    "faq.q1": "It won't run",
    "faq.q3": "How do I open the developer window?",
    "faq.a3": "<p>Please check the <b>txt file</b> included in the game folder. It explains how to open the developer window.</p>",
    "faq.q4": "How do I change the language?",
    "faq.a4": "<p>A language screen appears the first time you run the game. Later, change it in Settings → Language. (한국어 · English · 日本語 · 简体中文 · Español)</p>",
    "hero.count": "Downloads",
    "faq.q7": "Does it run on Mac (macOS)?",
    "faq.a7": "<p>Yes, there is a Mac (macOS) version too. Use the macOS button above.</p>",
    "terms.h": "Please check before downloading", "terms.req": "Redistribution or AI copying may result in legal penalties", "terms.must": "(required)", "terms.opt": "Please enjoy the game", "terms.choice": "(optional)", "terms.cancel": "Cancel", "terms.ok": "Download",
    "faq.q5": "Does it run on phones or tablets?",
    "foot.creator": "Created by", "foot.contact": "Contact", "foot.link": "Contact link",
    "foot.credit.old": "Fonts: Galmuri, Press Start 2P (SIL OFL 1.1) · No external servers or tracking code.",
    "dl.s1": "The whale is calling…", "dl.s2": "Tuning the frequency…", "dl.s3": "52Hz received! Downloading", "dl.done": "Download started. The whale answered.",
    "meta.title": "52Hz - LOST FREQUENCY | Download",
    "meta.desc": "On a lonely sea, a frequency no one ever heard. Download a Python Pygame pixel runner about a dolphin and the 52Hz whale."
  };

  TEXT.ja = {
    "papers.h": "52Hzのクジラの論文",
    "papers.sub": "ゲームのモチーフになった、実在する52Hzのクジラの研究です。",
    "papers.view": "論文を見る",
    "papers.nav": "論文",
    "papers.1.d": "米海軍の水中聴音網(SOSUS)で、1992年から12年間52Hzの声を追跡した研究です。同じ声を出す別のクジラは見つからず、ほかのクジラとは関係なく単独で移動していたとされています。",
    "papers.2.d": "同じ研究チームが、北太平洋のシロナガスクジラ・ナガスクジラ・ザトウクジラの声が季節や地域でどう変わるかをまとめた研究です。無料で読めます。",
    "papers.note": "「論文を見る」を押すと学術誌のサイトが新しいタブで開きます。学術誌の方針により有料の場合があります。",
    "trailer.h": "トレーラー",
    "trailer.watch": "トレーラーを見る",
    "deep.alt": "泳ぐ52Hzのクジラ",
    "deep.cap": "今日もクジラは歌っています。",
    "nav.label": "メニュー",
    "spec.others": "ほかのクジラ 10–39Hz",
    "spec.alone": "ひとりぼっちのクジラ",
    "outro.up": "上に戻ってダウンロード ↑",
    "inst.h": "実行方法",
    "inst.sub": "OSを自動で判別して、合った方法を先に表示します。",
    "s1.t": "解凍する",
    "s1.win": "ダウンロードしたzipを右クリックして「すべて展開」します。",
    "s1.mac": "ダウンロードしたzipをダブルクリックして解凍します。",
    "s2.t": "ゲームを起動",
    "s2.win": "フォルダ内の.exeファイルをダブルクリックします。Windowsの警告が出たら「詳細情報」→「実行」を押します。",
    "s2.mac": "解凍したフォルダ内のゲームファイルを開きます。",
    "faq.a1": "<ul><li>先に解凍してください。zipの中から直接実行すると動かないことがあります。</li><li>WindowsのSmartScreenが止めたら「詳細情報」→「実行」を押します。</li><li>ウイルス対策ソフトが止める場合は、このファイルを例外に登録します。</li></ul>",
    "faq.q6": "ゲームが終了しない・難しすぎる",
    "faq.a6": "<p>ゲームが終了しないときは、タスクマネージャー(Windowsは <kbd class=\"key sm\">Ctrl</kbd> + <kbd class=\"key sm\">Shift</kbd> + <kbd class=\"key sm\">Esc</kbd>)か開発者ウィンドウから終了します。</p><p>難しすぎるときは、開発者ウィンドウ(下の質問を参照)で無敵などのオプションをオンにできます。</p>",
    "faq.a5": "<p>現在はPC(Windows、macOS)版のみです。スマホ・タブレット版は今後リリース予定です。</p>",
    "skip": "本文へスキップ", "lang.label": "言語選択",
    "hero.tag": "孤独な海の上、誰にも届かなかった周波数",
    "hero.dl": "入手する", "hero.ver": "バージョン", "hero.size": "ファイルサイズ", "hero.fmt": "形式",
    "hero.mobile": "現在はPC向けのゲームです。モバイル版は今後リリース予定です。",
    "hero.os": "{os}を検出 · 実行方法を見る",
    "about.h": "ゲーム紹介",
    "about.p1": "遠い海のどこかで、低い鳴き声が響いています。52Hz。ほかのクジラとは周波数が違うため、長いあいだ誰にも届きませんでした。",
    "about.p2": "小さなイルカはその声に導かれて旅に出ます。海に散らばった5つのHzアーティファクトを集め、孤独な52Hzのクジラと話すために。",
    "about.p3": "障害物をよけながら5つのステージを泳ぎ抜くと、52Hzのクジラと出会う結末が待っています。結末はぜひ自分の目で。",
    "about.s1": "ステージ", "about.s2": "Hzアーティファクト", "about.s3": "対応言語",
    "feat.h": "特徴",
    "feat.1.t": "コードで描いたピクセルアート", "feat.1.d": "イルカも海もクラーケンも。すべてのグラフィックを画像ファイルなしで、コードで一マスずつ描きました。",
    "feat.2.t": "ステージごとのボスと障害物", "feat.2.d": "銛、竜巻、クラゲ、サメ、機雷、デンキウナギ…。ステージごとに新しい障害物とボスが待っています。",
    "feat.3.t": "真珠とアーティファクト能力", "feat.3.d": "障害物のあいだの真珠を集めてステージをクリアすると、アーティファクト能力を選んで強くなれます。",
    "feat.4.t": "5言語対応", "feat.4.d": "한국어、English、日本語、简体中文、Español。ゲーム内でいつでも切り替えられます。",
    "shots.h": "スクリーンショット", "shots.hint": "クリックすると拡大できます。", "shots.prev": "前へ", "shots.next": "次へ", "shots.close": "閉じる",
    "shots.ph": "スクリーンショット枠", "shots.n": "スクリーンショット {n}",
    "shots.alt.1": "52Hzのロゴとメニューが並ぶタイトル画面",
    "shots.alt.2": "ステージ1 澄んだ青い海、真珠と竜巻",
    "shots.alt.3": "ステージ2 紫の深海、網と真珠",
    "shots.alt.4": "ステージ3 暗い海藻の森、機雷",
    "shots.alt.5": "ステージ4 クラーケンの巣、網と赤い真珠",
    "shots.alt.6": "操作方法の画面", "inst.tabs": "OSを選択", "inst.auto": "自動検出",
    "s4.t": "操作方法", "s4.d": "キーボードで泳ぎます。",
    "ctl.jump": "ジャンプ(水面で息つぎ)", "ctl.down": "海の下へ移動(下で ↑ / W = 中間へ)", "ctl.dash": "ダッシュ(短い無敵)",
    "ctl.talk": "会話を進める・メニュー選択(クリックも可)", "ctl.pause": "一時停止(カットシーンではスキップ)", "ctl.full": "フルスクリーン",
    "ctl.tip": "息ゲージが0になるとゲームオーバーです。ときどきジャンプして水面で息を吸いましょう。",
    "copy": "コピー", "copied": "コピーしました", "copyfail": "コピー失敗",
    "faq.h": "よくある質問",
    "faq.q1": "起動しません",
    "faq.q3": "開発者ウィンドウはどう開きますか?",
    "faq.a3": "<p>ゲームフォルダに同梱されている<b>txtファイル</b>をご確認ください。開発者ウィンドウの開き方が書いてあります。</p>",
    "faq.q4": "言語はどう変えますか?",
    "faq.a4": "<p>初回起動時に言語選択画面が出ます。あとから設定 → 言語で変更できます。(한국어 · English · 日本語 · 简体中文 · Español)</p>",
    "hero.count": "ダウンロード数",
    "faq.q7": "Mac(macOS)でも遊べますか?",
    "faq.a7": "<p>はい、Mac(macOS)版もあります。上のmacOSボタンからダウンロードしてください。</p>",
    "terms.h": "ダウンロード前にご確認ください", "terms.req": "再配布およびAIによるコピーは法的処罰の対象となる場合があります", "terms.must": "(必須)", "terms.opt": "ゲームを楽しんでください", "terms.choice": "(任意)", "terms.cancel": "キャンセル", "terms.ok": "ダウンロード",
    "faq.q5": "スマホやタブレットでも遊べますか?",
    "foot.creator": "制作", "foot.contact": "お問い合わせ", "foot.link": "お問い合わせリンク",
    "foot.credit.old": "フォント: Galmuri, Press Start 2P (SIL OFL 1.1) · 外部サーバーや追跡コードは使いません。",
    "dl.s1": "クジラが呼んでいます…", "dl.s2": "周波数を合わせています…", "dl.s3": "52Hz受信完了! ダウンロード中", "dl.done": "ダウンロードを開始しました。クジラが答えました。",
    "meta.title": "52Hz - LOST FREQUENCY | ダウンロード",
    "meta.desc": "孤独な海の上、誰にも届かなかった周波数。イルカと52Hzのクジラの物語を描いたPython Pygameのピクセルランナーゲームをダウンロード。"
  };

  TEXT.zh = {
    "papers.h": "关于52Hz鲸鱼的论文",
    "papers.sub": "这是关于游戏原型——真实存在的52Hz鲸鱼的研究。",
    "papers.view": "查看论文",
    "papers.nav": "论文",
    "papers.1.d": "研究团队利用美国海军水下监听网（SOSUS），从1992年起追踪52Hz的声音长达12年。没有发现发出相同声音的其他鲸鱼，它的移动路线也与其他鲸鱼无关。",
    "papers.2.d": "同一研究团队整理了北太平洋蓝鲸、长须鲸和座头鲸的叫声如何随季节和区域变化。可免费阅读。",
    "papers.note": "点击“查看论文”会在新标签页打开期刊网站。部分论文可能因出版方政策需要付费。",
    "trailer.h": "预告片",
    "trailer.watch": "观看预告片",
    "deep.alt": "正在游泳的52Hz鲸鱼",
    "deep.cap": "今天，鲸鱼也在歌唱。",
    "nav.label": "菜单",
    "spec.others": "其他鲸鱼 10–39Hz",
    "spec.alone": "孤独的鲸鱼",
    "outro.up": "回到顶部下载 ↑",
    "inst.h": "运行方法",
    "inst.sub": "会自动识别你的操作系统，并优先显示对应的方法。",
    "s1.t": "解压",
    "s1.win": "右键点击下载的 zip，选择“全部解压缩”。",
    "s1.mac": "双击下载的 zip 即可解压。",
    "s2.t": "启动游戏",
    "s2.win": "双击文件夹里的 .exe 文件。如果 Windows 弹出警告，请点“更多信息”→“仍要运行”。",
    "s2.mac": "打开解压后文件夹里的游戏文件。",
    "faq.a1": "<ul><li>请先解压。直接在 zip 里运行可能无法启动。</li><li>如果被 Windows SmartScreen 拦截，请点“更多信息”→“仍要运行”。</li><li>如果被杀毒软件拦截，请把该文件加入例外。</li></ul>",
    "faq.q6": "游戏关不掉，或者太难了",
    "faq.a6": "<p>游戏关不掉时，请用任务管理器（Windows 按 <kbd class=\"key sm\">Ctrl</kbd> + <kbd class=\"key sm\">Shift</kbd> + <kbd class=\"key sm\">Esc</kbd>）或开发者窗口来结束。</p><p>觉得太难时，可以打开开发者窗口（见下面的问题）开启无敌等选项。</p>",
    "faq.a5": "<p>目前只有电脑版（Windows、macOS）。手机和平板版本将在之后推出。</p>",
    "skip": "跳到正文", "lang.label": "选择语言",
    "hero.tag": "孤独的海面上，无人听见的频率",
    "hero.dl": "前往获取", "hero.ver": "版本", "hero.size": "文件大小", "hero.fmt": "格式",
    "hero.mobile": "目前是电脑游戏，手机版将在之后推出。",
    "hero.os": "检测到 {os} · 查看运行方法",
    "about.h": "游戏介绍",
    "about.p1": "遥远的海里，传来一声低沉的鸣叫。52Hz。它的频率与其他鲸鱼不同，所以很久很久都没有传到任何人耳中。",
    "about.p2": "小海豚被这声音吸引，踏上旅程。它要收集散落在海中的5个Hz神器，去和孤独的52Hz鲸鱼对话。",
    "about.p3": "躲过各种障碍，游过5个关卡，与52Hz鲸鱼相遇的结局就在前方。结局请亲自去看看。",
    "about.s1": "关卡", "about.s2": "Hz神器", "about.s3": "支持语言",
    "feat.h": "特色",
    "feat.1.t": "用代码画出的像素画", "feat.1.d": "海豚、大海、克拉肯。所有画面都没有使用图片文件，全部由代码一格一格画成。",
    "feat.2.t": "每个关卡的Boss与障碍", "feat.2.d": "鱼叉、龙卷风、水母、鲨鱼、水雷、电鳗……每个关卡都有新的障碍和Boss。",
    "feat.3.t": "珍珠与神器能力", "feat.3.d": "收集障碍之间的珍珠并通关，就能选择神器能力，让自己变得更强。",
    "feat.4.t": "支持5种语言", "feat.4.d": "한국어、English、日本語、简体中文、Español。可在游戏中随时切换。",
    "shots.h": "游戏截图", "shots.hint": "点击截图可放大查看。", "shots.prev": "上一张", "shots.next": "下一张", "shots.close": "关闭",
    "shots.ph": "截图占位图", "shots.n": "截图 {n}",
    "shots.alt.1": "标题画面，带有 52Hz 标志和菜单",
    "shots.alt.2": "第1关，清澈的蓝色海洋，有珍珠和龙卷风",
    "shots.alt.3": "第2关，紫色深海，有渔网和珍珠",
    "shots.alt.4": "第3关，黑暗的海草森林，有水雷",
    "shots.alt.5": "第4关，克拉肯的巢穴，有渔网和红色珍珠",
    "shots.alt.6": "操作方法画面", "inst.tabs": "操作系统", "inst.auto": "自动识别",
    "s4.t": "操作方法", "s4.d": "用键盘游动。",
    "ctl.jump": "跳跃（在水面上换气）", "ctl.down": "向海底下潜（在下方按 ↑ / W = 回到中层）", "ctl.dash": "冲刺（短暂无敌）",
    "ctl.talk": "跳过对话 · 选择菜单（也可以点击）", "ctl.pause": "暂停（过场动画中为跳过）", "ctl.full": "全屏",
    "ctl.tip": "气息条降到 0 就会游戏结束。请不时跳到水面上换气。",
    "copy": "复制", "copied": "已复制", "copyfail": "复制失败",
    "faq.h": "常见问题",
    "faq.q1": "运行不了怎么办？",
    "faq.q3": "如何打开开发者窗口？",
    "faq.a3": "<p>请查看游戏文件夹里附带的<b>txt 文件</b>，里面写有打开开发者窗口的方法。</p>",
    "faq.q4": "怎么切换语言？",
    "faq.a4": "<p>第一次运行会先出现语言选择界面。之后可在 设置 → 语言 中更改。（한국어 · English · 日本語 · 简体中文 · Español）</p>",
    "hero.count": "下载次数",
    "faq.q7": "Mac（macOS）能玩吗？",
    "faq.a7": "<p>有的，也提供 Mac（macOS）版。请使用上方的 macOS 按钮下载。</p>",
    "terms.h": "下载前请确认", "terms.req": "二次分发及 AI 复制可能会受到法律处罚", "terms.must": "（必填）", "terms.opt": "请尽情享受游戏", "terms.choice": "（选填）", "terms.cancel": "取消", "terms.ok": "下载",
    "faq.q5": "手机或平板能玩吗？",
    "foot.creator": "制作", "foot.contact": "联系", "foot.link": "联系方式链接",
    "foot.credit.old": "字体：Galmuri、Press Start 2P（SIL OFL 1.1）· 不使用外部服务器和追踪代码。",
    "dl.s1": "鲸鱼正在呼唤…", "dl.s2": "正在调整频率…", "dl.s3": "已收到 52Hz！正在下载", "dl.done": "已开始下载，鲸鱼回应了。",
    "meta.title": "52Hz - LOST FREQUENCY | 下载",
    "meta.desc": "孤独的海面上，无人听见的频率。下载这款讲述海豚与52Hz鲸鱼的 Python Pygame 像素跑酷游戏。"
  };

  TEXT.es = {
    "papers.h": "Investigación sobre la ballena de 52Hz",
    "papers.sub": "Estudios reales sobre la ballena de 52Hz que inspiró el juego.",
    "papers.view": "Ver artículo",
    "papers.nav": "Artículos",
    "papers.1.d": "Con la red de hidrófonos SOSUS de la Marina de EE. UU., el equipo siguió el canto de 52Hz durante 12 años desde 1992. No encontraron otra ballena con un canto parecido, y sus movimientos no parecían relacionados con los de otras ballenas.",
    "papers.2.d": "El mismo equipo describe cómo varían por estación y región los cantos de la ballena azul, el rorcual común y la yubarta en el Pacífico Norte. De acceso libre.",
    "papers.note": "«Ver artículo» abre la web de la revista en una pestaña nueva. Algunos artículos pueden ser de pago según la editorial.",
    "trailer.h": "Tráiler",
    "trailer.watch": "Ver tráiler",
    "deep.alt": "La ballena de 52Hz nadando",
    "deep.cap": "La ballena sigue cantando hoy.",
    "nav.label": "Menú",
    "spec.others": "Otras ballenas 10–39Hz",
    "spec.alone": "La ballena solitaria",
    "outro.up": "Volver arriba para descargar ↑",
    "inst.h": "Cómo ejecutarlo",
    "inst.sub": "Detectamos tu sistema operativo y mostramos primero sus pasos.",
    "s1.t": "Descomprime",
    "s1.win": "Haz clic derecho en el zip descargado y elige “Extraer todo”.",
    "s1.mac": "Haz doble clic en el zip descargado para descomprimirlo.",
    "s2.t": "Inicia el juego",
    "s2.win": "Haz doble clic en el archivo .exe de la carpeta. Si Windows muestra una advertencia, pulsa “Más información” → “Ejecutar de todas formas”.",
    "s2.mac": "Abre el archivo del juego dentro de la carpeta descomprimida.",
    "faq.a1": "<ul><li>Descomprime primero. Ejecutarlo desde dentro del zip puede fallar.</li><li>Si Windows SmartScreen lo bloquea, pulsa “Más información” → “Ejecutar de todas formas”.</li><li>Si tu antivirus lo bloquea, añade el archivo como excepción.</li></ul>",
    "faq.q6": "El juego no se cierra o es demasiado difícil",
    "faq.a6": "<p>Si el juego no se cierra, termínalo desde el Administrador de tareas (Windows: <kbd class=\"key sm\">Ctrl</kbd> + <kbd class=\"key sm\">Mayús</kbd> + <kbd class=\"key sm\">Esc</kbd>) o desde la ventana de desarrollador.</p><p>Si es demasiado difícil, abre la ventana de desarrollador (ver la pregunta siguiente) y activa opciones como la invencibilidad.</p>",
    "faq.a5": "<p>Por ahora solo está para PC (Windows y macOS). La versión para móviles y tabletas llegará más adelante.</p>",
    "skip": "Saltar al contenido", "lang.label": "Idioma",
    "hero.tag": "En un mar solitario, una frecuencia que nadie escuchó",
    "hero.dl": "Ir a descargar", "hero.ver": "Versión", "hero.size": "Tamaño", "hero.fmt": "Formato",
    "hero.mobile": "Por ahora es un juego de PC. La versión móvil llegará más adelante.",
    "hero.os": "{os} detectado · Ver cómo ejecutarlo",
    "about.h": "Sobre el juego",
    "about.p1": "En algún lugar del mar profundo resuena un canto grave. 52Hz. Su frecuencia es distinta a la de las demás ballenas, así que durante mucho tiempo no llegó a nadie.",
    "about.p2": "Un pequeño delfín se pone en camino atraído por ese sonido. Reúne cinco artefactos Hz dispersos por el mar para, por fin, hablar con la solitaria ballena de 52Hz.",
    "about.p3": "Esquiva obstáculos a lo largo de cinco etapas y te espera un final junto a la ballena de 52Hz. Descúbrelo tú mismo.",
    "about.s1": "Etapas", "about.s2": "Artefactos Hz", "about.s3": "Idiomas",
    "feat.h": "Características",
    "feat.1.t": "Pixel art dibujado con código", "feat.1.d": "El delfín, el mar, el kraken. Todos los gráficos están dibujados píxel a píxel con código, sin archivos de imagen.",
    "feat.2.t": "Un jefe y nuevos peligros por etapa", "feat.2.d": "Arpones, tornados, medusas, tiburones, minas, anguilas eléctricas… cada etapa trae obstáculos y un jefe nuevos.",
    "feat.3.t": "Perlas y poderes de artefacto", "feat.3.d": "Recoge perlas entre los obstáculos, supera la etapa y elige un poder de artefacto para hacerte más fuerte.",
    "feat.4.t": "5 idiomas", "feat.4.d": "한국어, English, 日本語, 简体中文, Español. Cámbialo cuando quieras dentro del juego.",
    "shots.h": "Capturas", "shots.hint": "Haz clic en una captura para ampliarla.", "shots.prev": "Anterior", "shots.next": "Siguiente", "shots.close": "Cerrar",
    "shots.ph": "Imagen de ejemplo", "shots.n": "Captura {n}",
    "shots.alt.1": "Pantalla de título con el logotipo 52Hz y el menú",
    "shots.alt.2": "Etapa 1, un mar azul claro con perlas y un tornado",
    "shots.alt.3": "Etapa 2, el mar profundo violeta con una red y perlas",
    "shots.alt.4": "Etapa 3, un bosque de algas oscuro con una mina",
    "shots.alt.5": "Etapa 4, la guarida del kraken con una red y perlas rojas",
    "shots.alt.6": "Pantalla de controles", "inst.tabs": "Sistema operativo", "inst.auto": "Detectado",
    "s4.t": "Controles", "s4.d": "Muévete nadando con el teclado.",
    "ctl.jump": "Saltar (respirar en la superficie)", "ctl.down": "Bajar al fondo (desde abajo, ↑ / W = volver al medio)", "ctl.dash": "Embestida (breve invencibilidad)",
    "ctl.talk": "Avanzar diálogos · elegir en menús (también con clic)", "ctl.pause": "Pausa (en las escenas, saltar)", "ctl.full": "Pantalla completa",
    "ctl.tip": "Si el medidor de aire llega a 0, se acaba la partida. Salta de vez en cuando a la superficie para respirar.",
    "copy": "Copiar", "copied": "Copiado", "copyfail": "Error al copiar",
    "faq.h": "Preguntas frecuentes",
    "faq.q1": "No se ejecuta",
    "faq.q3": "¿Cómo abro la ventana de desarrollador?",
    "faq.a3": "<p>Consulta el <b>archivo txt</b> incluido en la carpeta del juego. Ahí se explica cómo abrir la ventana de desarrollador.</p>",
    "faq.q4": "¿Cómo cambio el idioma?",
    "faq.a4": "<p>La primera vez que lo ejecutes aparece una pantalla de idioma. Después puedes cambiarlo en Ajustes → Idioma. (한국어 · English · 日本語 · 简体中文 · Español)</p>",
    "hero.count": "Descargas",
    "faq.q7": "¿Funciona en Mac (macOS)?",
    "faq.a7": "<p>Sí, también hay versión para Mac (macOS). Usa el botón macOS de arriba.</p>",
    "terms.h": "Confirma antes de descargar", "terms.req": "La redistribución o la copia con IA pueden acarrear sanciones legales", "terms.must": "(obligatorio)", "terms.opt": "Disfruta del juego", "terms.choice": "(opcional)", "terms.cancel": "Cancelar", "terms.ok": "Descargar",
    "faq.q5": "¿Funciona en móviles o tabletas?",
    "foot.creator": "Creado por", "foot.contact": "Contacto", "foot.link": "Enlace de contacto",
    "foot.credit.old": "Fuentes: Galmuri, Press Start 2P (SIL OFL 1.1) · Sin servidores externos ni código de seguimiento.",
    "dl.s1": "La ballena está llamando…", "dl.s2": "Sintonizando la frecuencia…", "dl.s3": "¡52Hz recibido! Descargando", "dl.done": "Descarga iniciada. La ballena respondió.",
    "meta.title": "52Hz - LOST FREQUENCY | Descarga",
    "meta.desc": "En un mar solitario, una frecuencia que nadie escuchó. Descarga este juego pixel runner en Python y Pygame sobre un delfín y la ballena de 52Hz."
  };

  /* 한국어 원문은 HTML에서 읽어 와서(중복 없이) 사전에 넣는다 */
  $$("[data-i18n]").forEach(function (el) { var k = el.getAttribute("data-i18n"); if (!(k in TEXT.ko)) TEXT.ko[k] = el.textContent; });
  $$("[data-i18n-html]").forEach(function (el) { var k = el.getAttribute("data-i18n-html"); if (!(k in TEXT.ko)) TEXT.ko[k] = el.innerHTML.trim(); });
  $$("[data-i18n-attr]").forEach(function (el) {
    el.getAttribute("data-i18n-attr").split(";").forEach(function (p) {
      var a = p.split(":"); if (!(a[1] in TEXT.ko)) TEXT.ko[a[1]] = el.getAttribute(a[0]);
    });
  });

  var lang = "ko";
  var osKey = "win";
  var OS_NAME = { win: "Windows", mac: "macOS", linux: "Linux" };

  function t(key, vars) {
    var s = (TEXT[lang] && TEXT[lang][key] != null) ? TEXT[lang][key] : TEXT.ko[key];
    if (s == null) return "";
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace("{" + k + "}", vars[k]); });
    return s;
  }

  function applyLang(code, persist) {
    var wasG = typeof glitchOn !== "undefined" && glitchOn;
    if (wasG) uncorrupt();
    if (!TEXT[code]) code = "ko";
    lang = code;
    document.documentElement.lang = code === "zh" ? "zh-CN" : code;
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-html]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
    $$("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (p) { var a = p.split(":"); el.setAttribute(a[0], t(a[1])); });
    });
    $$("#lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === code ? "true" : "false");
      if (b.dataset.lang === code) $("#lang-cur").textContent = b.textContent;
    });
    document.title = t("meta.title");
    var md = $('meta[name="description"]'); if (md) md.setAttribute("content", t("meta.desc"));
    $("#os-hint").textContent = t("hero.os", { os: OS_NAME[detected.os] });
    refreshGallery();
    if (persist) { try { localStorage.setItem("lang52", code); } catch (e) {} }
    if (wasG) corrupt();
  }

  /* ───────── 운영체제 감지 ───────── */
  function detectOS() {
    var ua = navigator.userAgent || "";
    var plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    var s = (plat + " " + ua).toLowerCase();
    if (/android|iphone|ipad|ipod/.test(s)) return { os: "win", mobile: true };
    if (/win/.test(s)) return { os: "win", mobile: false };
    if (/mac/.test(s)) return { os: "mac", mobile: false };
    return { os: "win", mobile: false, unknown: true };      // Linux 등: 맞는 파일이 없어 Windows를 기본으로 보여줌
  }
  var detected = detectOS();

  function setOS(os, focus) {
    osKey = os;
    $$("#os-tabs [role=tab]").forEach(function (b) {
      var on = b.dataset.os === os;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    $$(".panel").forEach(function (p) { p.hidden = p.dataset.os !== os; });
  }
  function initTabs() {
    var tabs = $$("#os-tabs [role=tab]");
    tabs.forEach(function (b) {
      b.addEventListener("click", function () { setOS(b.dataset.os, false); });
      b.addEventListener("keydown", function (e) {
        var i = tabs.indexOf(b), n = -1;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i + tabs.length - 1) % tabs.length;
        else if (e.key === "Home") n = 0;
        else if (e.key === "End") n = tabs.length - 1;
        if (n >= 0) { e.preventDefault(); setOS(tabs[n].dataset.os, true); }
      });
      var badge = $(".badge", b);
      if (badge) badge.hidden = detected.mobile || detected.unknown || b.dataset.os !== detected.os;
    });
    setOS(detected.os, false);
    $("#os-hint").addEventListener("click", function () { setOS(detected.os, false); });
  }

  /* ───────── 코드 복사 ───────── */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (res, rej) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;left:-9999px;top:0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? res() : rej(); } catch (e) { rej(e); } finally { document.body.removeChild(ta); }
    });
  }
  function initCopy() {
    $$(".copy").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var code = $("code", btn.parentNode).textContent;
        var label = $("span", btn);
        var restore = function () { label.setAttribute("data-i18n", "copy"); label.textContent = t("copy"); btn.classList.remove("ok"); };
        copyText(code).then(function () {
          label.removeAttribute("data-i18n"); label.textContent = t("copied"); btn.classList.add("ok");
        }, function () { label.removeAttribute("data-i18n"); label.textContent = t("copyfail"); });
        setTimeout(restore, 1800);
      });
    });
  }

  /* ───────── 다운로드 연출 (파일은 그대로 바로 받아짐) ───────── */
  var dlBusy = false;
  function initDownload() {
    $$(".js-download").forEach(function (a) {
      var f = CONFIG.files[a.dataset.os];
      a.setAttribute("data-href", f.file);
      a.addEventListener("click", function (e) { e.preventDefault(); askTerms(a); });
    });
    var dlg = $("#terms"), req = $("#chk-req"), ok = $("#terms-ok"), pend = null;
    req.addEventListener("change", function () { ok.disabled = !req.checked; });
    $("#terms-cancel").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    ok.addEventListener("click", function () {
      if (!req.checked || !pend) return;
      var a = pend; dlg.close();
      var l = document.createElement("a");
      l.href = a.getAttribute("data-href"); l.target = "_blank"; l.rel = "noopener";
      document.body.appendChild(l); l.click(); l.remove();
      startDlFx(a);
    });
    function askTerms(a) {
      if (dlBusy) return;
      pend = a; req.checked = false; $("#chk-opt").checked = false; ok.disabled = true;
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    }
  }
  function startDlFx(a) {
    if (dlBusy) return;
    dlBusy = true;
    var toast = $("#toast"), txt = $("#toast-text"), label = $(".btn-label", a);
    a.classList.add("busy");
    toast.hidden = false;
    var steps = ["dl.s1", "dl.s2", "dl.s3"];
    var set = function (k) { txt.textContent = t(k); if (label) { label.removeAttribute("data-i18n"); label.textContent = t(k); } };
    set(steps[0]);
    setTimeout(function () { set(steps[1]); }, 1300);
    setTimeout(function () { set(steps[2]); }, 2600);
    setTimeout(function () { txt.textContent = t("dl.done"); if (label) label.textContent = t("dl.done"); }, 3900);
    setTimeout(function () {
      toast.hidden = true; a.classList.remove("busy"); dlBusy = false;
      if (label) { label.setAttribute("data-i18n", "hero.dl"); label.textContent = t("hero.dl"); }
    }, 5600);
  }

  /* ───────── 픽셀 도안 (고래 실루엣, 카드 아이콘) ───────── */
  function gridSVG(rows, colors) {
    var w = 0, h = rows.length, out = "";
    rows.forEach(function (r) { if (r.length > w) w = r.length; });
    rows.forEach(function (r, y) {
      var x = 0;
      while (x < r.length) {
        var c = r[x];
        if (c === ".") { x++; continue; }
        var x2 = x; while (x2 < r.length && r[x2] === c) x2++;
        out += '<rect x="' + x + '" y="' + y + '" width="' + (x2 - x) + '" height="1" fill="' + colors[c] + '"/>';
        x = x2;
      }
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + " " + h + '" shape-rendering="crispEdges" focusable="false">' + out + "</svg>";
  }
  function initArt() {
    var whale = [
      "..............aaaaaaaaaaaaaa..........",
      "..........aaaaaaaaaaaaaaaaaaaaaa......",
      "........aaaaaaaaaaaaaaaaaaaaaaaaaa....",
      "aa.....aaaaaaaaaaaaaaaaaaaaaaaaaaaaa..",
      ".aaa..aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa.",
      "..aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaeaaa",
      "...aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      "..aaaa.bbbbbbbbbbbbbbbbbbbbbbbbbbbaaa.",
      ".aa.....bbbbbbbbbbbbbbbbbbbbbbbaaaa...",
      "aa.........bbbbbbbbbbbbbbbbbbaaa......",
      "...........aaa....aaaaaaaa............",
      "............aa......aaa..............."
    ];
    $("#whale").innerHTML = gridSVG(whale, { a: "#a78bfa", b: "#c4b5fd", e: "#5eead4" });
    var kraken = [
      "...aaaaa...", "..aaaaaaa..", ".aaaaaaaaa.", ".aawaaawaa.", ".aaaaaaaaa.", "..aaaaaaa..",
      ".a.a.a.a.a.", ".a.a.a.a.a.", "a..a.a.a..a", "a.a..a..a.a", "...a.....a."
    ];
    var octo = [
      "...aaaaa...", "..aaaaaaa..", ".aaaaaaaaa.", ".aaweaweaa.", ".aaaaaaaaa.", ".aaabbbaaa.",
      "..aaaaaaa..", ".a.a.a.a.a.", "a..a.a.a..a", "a.a..a..a.a", "a.....a...a"
    ];
    var pearl = [
      "...........", "....aaa....", "..aaaaaaa..", "..awwaaaa..", ".aawaaaaaa.", ".aaaaaaaaa.",
      ".aaaaaaaab.", "..aaaaaab..", "..aaaaabb..", "....abb....", "..........."
    ];
    var pixel = [
      "...........", ".aaaa.bbbb.", ".aaaa.bbbb.", ".aaaa.bbbb.", ".aaaa.bbbb.", "...........",
      ".bbbb.cccc.", ".bbbb.cccc.", ".bbbb.cccc.", ".bbbb.cccc.", "..........."
    ];
    var globe = [
      "...aaaaa...", "..a..a..a..", ".a..a.a..a.", "aaaaaaaaaaa", "a...a.a...a", "a...a.a...a",
      "aaaaaaaaaaa", ".a..a.a..a.", "..a..a..a..", "...aaaaa...", "..........."
    ];
    $$("[data-icon]").forEach(function (el) {
      var k = el.dataset.icon;
      if (k === "kraken") el.innerHTML = gridSVG(kraken, { a: "#8fd8ff", w: "#ffffff" });
      else if (k === "pearl") el.innerHTML = gridSVG(pearl, { a: "#cdf4ff", w: "#ffffff", b: "#6fa8d8" });
      else if (k === "pixel") el.innerHTML = gridSVG(pixel, { a: "#6fe3f5", b: "#3d7fd1", c: "#e8f5ff" });
      else if (k === "globe") el.innerHTML = gridSVG(globe, { a: "#6fe3f5" });
    });
  }

  /* ───────── 올라가는 빛 입자 + 고래의 노래 파동 ───────── */
  /* 공용 루프: 30fps로 묶어서 한 번에 그림, 탭이 숨겨지면 멈춤 */
  var PCOLS = null, WCOLS = null;
  var ticks = [], loopOn = false, lastT = 0, acc = 0, STEP = 1 / 30;
  function addTick(fn) {
    ticks.push(fn);
    if (reduced || loopOn) return;
    loopOn = true;
    var frame = function (ts) {
      if (!document.hidden) {
        var dt = Math.min(0.1, (ts - lastT) / 1000 || 0);
        acc += dt;
        if (acc >= STEP) { for (var i = 0; i < ticks.length; i++) ticks[i](acc); acc = 0; }
      }
      lastT = ts;
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  function initBubbles() {
    var cv = $("#bubbles"), ctx = cv.getContext("2d", { alpha: true });
    var w = 0, h = 0, parts = [], tt = 0;
    var cols = ["#bef0ff", "#78dcf5", "#e8f5ff", "#96c8ff"];
    function mk(init) {
      var s = [1, 2, 2, 3][(Math.random() * 4) | 0];
      return { x: Math.random() * w, y: init ? Math.random() * h : h + 10, s: s, vy: 8 + Math.random() * 18 + s * 2,
        ph: Math.random() * 6.28, amp: 4 + Math.random() * 14, w: 0.3 + Math.random() * 0.5,
        c: cols[(Math.random() * cols.length) | 0], a: 0.25 + Math.random() * 0.5 };
    }
    function resize() {
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w; cv.height = h;                         // 픽셀 입자라 고해상도가 필요 없음
      var n = Math.min(48, Math.round(w * h / 24000));
      while (parts.length < n) parts.push(mk(true));
      parts.length = n;
      draw(0);
    }
    function draw(dt) {
      ctx.clearRect(0, 0, w, h);
      tt += dt;
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.y -= p.vy * dt;
        if (p.y < -10) { parts[i] = p = mk(false); }
        var fade = p.y / (h * 0.35); if (fade > 1) fade = 1; else if (fade < 0) fade = 0;
        ctx.globalAlpha = p.a * fade;
        ctx.fillStyle = PCOLS ? PCOLS[i % PCOLS.length] : p.c;
        ctx.fillRect((p.x + Math.sin(tt * p.w + p.ph) * p.amp) | 0, p.y | 0, p.s, p.s);
      }
      ctx.globalAlpha = 1;
    }
    var rt = 0;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(resize, 150); });
    resize();
    addTick(draw);
  }

  function initWave() {
    var cv = $("#wave"), ctx = cv.getContext("2d"), hero = $("#top");
    var w = 0, h = 0, tt = 0, visible = true;
    var layers = [
      { a: 14, f: 0.0085, s: 0.45, c: "rgba(111,227,245,.35)", y: 0.5 },
      { a: 20, f: 0.0052, s: 0.28, c: "rgba(90,150,230,.3)", y: 0.6 }
    ];
    function resize() {
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w; cv.height = h;
      draw(0);
    }
    function draw(dt) {
      tt += dt; ctx.clearRect(0, 0, w, h);
      var breathe = 0.65 + 0.35 * Math.sin(tt * 0.25);       // 고래의 노래처럼 천천히 커졌다 작아짐
      for (var i = 0; i < layers.length; i++) {
        var L = layers[i];
        ctx.fillStyle = WCOLS ? WCOLS[i] : L.c;
        for (var x = 0; x < w; x += 6) {
          var y = h * L.y + Math.sin(x * L.f + tt * L.s + i) * L.a * breathe + Math.sin(x * L.f * 2.3 - tt * L.s * 0.7) * L.a * 0.25;
          ctx.fillRect(x, (y / 2 | 0) * 2, 6, 2);
        }
      }
    }
    var rt = 0;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(resize, 150); });
    resize();
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(hero);
    addTick(function (dt) { if (visible) draw(dt); });
  }


  /* ───────── 52Hz 고래를 누르면: 뒤틀린 바다 ───────── */
  var glitchOn = false, gNodes = [], gTimer = 0;
  var GCH = "▓▒░█▚▞?#@%&¿¡§¶ÆØ¥ㄱㅁㅂㅍ꿰뷁쀍헿ㅿ";
  function scramble(str, k) {
    var out = "";
    for (var i = 0; i < str.length; i++) {
      var ch = str[i];
      out += (ch !== " " && ch !== "\n" && Math.random() < k) ? GCH[(Math.random() * GCH.length) | 0] : ch;
    }
    return out;
  }
  function corrupt() {
    gNodes = [];
    var walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!n.data.trim() || !p || /^(SCRIPT|STYLE|CODE)$/.test(p.nodeName) || p.closest("#toast,#lightbox,.lang")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n; while ((n = walk.nextNode())) { gNodes.push([n, n.data]); n.data = scramble(n.data, 0.45); }
    clearInterval(gTimer);
    if (!reduced) gTimer = setInterval(function () {        // 몇 군데씩 계속 깨졌다 말았다
      for (var i = 0; i < 6 && gNodes.length; i++) {
        var g = gNodes[(Math.random() * gNodes.length) | 0];
        if (g[0].isConnected) g[0].data = scramble(g[1], 0.2 + Math.random() * 0.6);
      }
    }, 260);
  }
  function uncorrupt() {
    clearInterval(gTimer);
    gNodes.forEach(function (g) { if (g[0].isConnected) g[0].data = g[1]; });
    gNodes = [];
  }
  function setGlitch(on) {
    glitchOn = on;
    var fl = $(".glitch-flash");
    fl.classList.remove("go"); void fl.offsetWidth; if (!reduced) fl.classList.add("go");
    document.documentElement.classList.toggle("glitch", on);
    $("#whale52").setAttribute("aria-pressed", on ? "true" : "false");
    if (on) corrupt(); else uncorrupt();
    PCOLS = on ? ["#ff1a2e", "#8a0010", "#ff4d5a", "#3a0006"] : null;
    WCOLS = on ? ["rgba(200,0,20,.45)", "rgba(110,0,12,.4)"] : null;
  }
  function initGlitch() {
    $("#whale52").addEventListener("click", function () { setGlitch(!glitchOn); });
    document.addEventListener("keydown", function (e) {               // Esc로도 원래 바다로
      if (e.key === "Escape" && glitchOn && !$("#lightbox").open && !$("#lang-menu").open) setGlitch(false);
    });
  }

  /* ───────── 스크롤 등장 ───────── */
  function initReveal() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window) || reduced) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (e) { io.observe(e); });
    setTimeout(function () { els.forEach(function (e) { if (e.getBoundingClientRect().top < window.innerHeight) e.classList.add("in"); }); }, 600);
  }

  /* ───────── 스크린샷 갤러리 ───────── */
  var shots = [];            // [{src, n, placeholder}]
  var track, dotsEl, prevBtn, nextBtn, dlg, lbImg, lbCap, lbIndex = 0;

  function placeholderSrc(n) {
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 480 270' shape-rendering='crispEdges'>" +
      "<defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#241a6e'/><stop offset='1' stop-color='#050818'/></linearGradient></defs>" +
      "<rect width='480' height='270' fill='url(#g)'/>" +
      "<rect y='96' width='480' height='4' fill='#8b5cf6' opacity='.7'/><rect y='200' width='480' height='70' fill='#0b1030'/>" +
      "<g fill='#2dd4bf'><rect x='150' y='130' width='60' height='16'/><rect x='134' y='122' width='24' height='8'/><rect x='210' y='138' width='16' height='8'/><rect x='168' y='118' width='12' height='12'/><rect x='126' y='146' width='12' height='8'/></g>" +
      "<rect x='194' y='134' width='4' height='4' fill='#050818'/>" +
      "<g fill='#c4b5fd'><rect x='300' y='80' width='6' height='6'/><rect x='340' y='150' width='4' height='4'/><rect x='80' y='170' width='6' height='6'/><rect x='400' y='110' width='4' height='4'/><rect x='260' y='190' width='4' height='4'/></g>" +
      "<text x='240' y='236' fill='#8ff7e8' font-family='monospace' font-size='16' text-anchor='middle'>52Hz · SCREENSHOT " + n + "</text></svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function imgOk(src) {
    return new Promise(function (res) { var i = new Image(); i.onload = function () { res(true); }; i.onerror = function () { res(false); }; i.src = src; });
  }
  function findShots() {
    var exts = ["png", "jpg", "webp"], found = [];
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function tryN(n) {
      if (n > 40) return Promise.resolve(found);
      var i = 0;
      function tryExt() {
        if (i >= exts.length) return Promise.resolve(false);
        var src = CONFIG.screenshotDir + "shot-" + pad(n) + "." + exts[i++];
        return imgOk(src).then(function (ok) { return ok ? src : tryExt(); });
      }
      return tryExt().then(function (src) { if (!src) return found; found.push(src); return tryN(n + 1); });
    }
    return tryN(1);
  }
  function altFor(s) {
    var k = "shots.alt." + s.n;
    if (s.placeholder) return t("shots.ph") + " " + s.n;
    var a = t(k);
    return a || t("shots.n", { n: s.n });
  }
  function buildGallery(list) {
    shots = list.length ? list.map(function (src, i) { return { src: src, n: i + 1, placeholder: false }; })
      : [1, 2, 3].map(function (n) { return { src: placeholderSrc(n), n: n, placeholder: true }; });
    track.innerHTML = ""; dotsEl.innerHTML = "";
    shots.forEach(function (s, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "slide";
      var im = document.createElement("img"); im.src = s.src; im.width = 480; im.height = 270; im.decoding = "async";
      if (i > 1) im.loading = "lazy";
      var cap = document.createElement("span"); cap.className = "cap"; cap.setAttribute("aria-hidden", "true");
      b.appendChild(im); b.appendChild(cap);
      b.addEventListener("click", function () { openLB(i); });
      im.addEventListener("error", function () { if (!s.placeholder) { s.placeholder = true; im.src = placeholderSrc(s.n); refreshGallery(); } });
      track.appendChild(b);
      var d = document.createElement("i"); dotsEl.appendChild(d);
    });
    refreshGallery(); updateDots();
  }
  function refreshGallery() {
    if (!track) return;
    $$(".slide", track).forEach(function (b, i) {
      var s = shots[i]; if (!s) return;
      var a = altFor(s);
      $("img", b).alt = a; $(".cap", b).textContent = a;
    });
    if (dlg && dlg.open) fillLB();
  }
  function slideStep() { var s = $(".slide", track); return s ? s.offsetWidth + 18 : 300; }
  function updateDots() {
    var sl = $$(".slide", track), c = track.scrollLeft + track.clientWidth / 2, best = 0, bd = 1e9;
    sl.forEach(function (s, i) { var d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - c); if (d < bd) { bd = d; best = i; } });
    $$("i", dotsEl).forEach(function (d, i) { d.classList.toggle("on", i === best); });
    prevBtn.disabled = track.scrollLeft < 4;
    nextBtn.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    prevBtn.style.opacity = prevBtn.disabled ? ".35" : ""; nextBtn.style.opacity = nextBtn.disabled ? ".35" : "";
  }
  function fillLB() {
    var s = shots[lbIndex]; if (!s) return;
    lbImg.src = s.src; lbImg.alt = altFor(s);
    lbCap.textContent = altFor(s) + "  (" + (lbIndex + 1) + " / " + shots.length + ")";
  }
  function openLB(i) { lbIndex = i; fillLB(); if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", ""); }
  function stepLB(d) { lbIndex = (lbIndex + d + shots.length) % shots.length; fillLB(); }
  function initGallery() {
    track = $("#track"); dotsEl = $("#dots"); prevBtn = $("#c-prev"); nextBtn = $("#c-next");
    dlg = $("#lightbox"); lbImg = $("#lb-img"); lbCap = $("#lb-cap");
    var beh = function () { return reduced ? "auto" : "smooth"; };
    prevBtn.addEventListener("click", function () { track.scrollBy({ left: -slideStep(), behavior: beh() }); });
    nextBtn.addEventListener("click", function () { track.scrollBy({ left: slideStep(), behavior: beh() }); });
    var tick = 0; track.addEventListener("scroll", function () { cancelAnimationFrame(tick); tick = requestAnimationFrame(updateDots); }, { passive: true });
    window.addEventListener("resize", updateDots);
    $("#lb-close").addEventListener("click", function () { dlg.close(); });
    $("#lb-prev").addEventListener("click", function () { stepLB(-1); });
    $("#lb-next").addEventListener("click", function () { stepLB(1); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); stepLB(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); stepLB(1); }
    });
    findShots().then(buildGallery);
  }


  /* ───────── 다운로드 수 (GitHub 릴리스, 읽기만 함) ───────── */
  function initCount() {
    var wrap = $("#meta-count-wrap"), out = $("#meta-count");
    function show(n) { out.textContent = Number(n).toLocaleString(); wrap.hidden = false; }
    var cache = null;
    try { cache = JSON.parse(localStorage.getItem("dl52") || "null"); } catch (e) {}
    if (cache && Date.now() - cache.t < 600000) { show(cache.n); return; }
    if (!window.fetch || location.protocol === "file:" && false) return;
    fetch("https://api.github.com/repos/" + CONFIG.repo + "/releases")
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (list) {
        var n = 0;
        list.forEach(function (rel) { (rel.assets || []).forEach(function (a) { n += a.download_count || 0; }); });
        try { localStorage.setItem("dl52", JSON.stringify({ t: Date.now(), n: n })); } catch (e) {}
        show(n);
      })
      .catch(function () {});
  }

  /* ───────── 시작 ───────── */
  function init() {
    $("#nav-dl").dataset.os = detected.os;
    $("#nav-dl").setAttribute("data-href", CONFIG.files[detected.os].file);
    if (detected.os === "mac") { var dr = $("#dl-row"); dr.insertBefore($("#dl-mac"), $("#dl-win")); $("#dl-mac").classList.remove("alt"); $("#dl-mac").classList.add("primary"); $("#dl-win").classList.remove("primary"); $("#dl-win").classList.add("alt"); }
    $("#meta-ver").textContent = CONFIG.version;
    $("#meta-size").textContent = CONFIG.files[detected.os].size || CONFIG.files.win.size;
    $("#size-win").textContent = CONFIG.files.win.size;
    $("#f-creator").textContent = CONFIG.creator;
    var c = $("#f-contact"); c.setAttribute("href", CONFIG.contact);
    c.addEventListener("click", function (e) { if (CONFIG.contact === "#") e.preventDefault(); });
    if (detected.mobile) $("#mobile-note").hidden = false;
    if (detected.mobile || detected.unknown) $("#os-hint").hidden = true;

    initArt(); initGlitch(); initTabs(); initCopy(); initDownload(); initGallery(); initCount();
    var menu = $("#lang-menu");
    $$("#lang button").forEach(function (b) { b.addEventListener("click", function () { applyLang(b.dataset.lang, true); menu.open = false; $("summary", menu).focus(); }); });
    document.addEventListener("click", function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
    menu.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.open) { menu.open = false; $("summary", menu).focus(); } });

    var saved = "ko";
    try { saved = localStorage.getItem("lang52") || "ko"; } catch (e) {}
    applyLang(saved, false);

    var bar = $(".topbar");
    var onScroll = function () { bar.classList.toggle("scrolled", window.scrollY > 30); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    var tv = $("#trailer-video");
    // 스크롤해서 절반 이상 보이면 소리 없이 자동 재생, 벗어나면 멈춤 (사용자가 직접 멈추면 다시 켜지 않음)
    var userPaused = false, autoPausing = false;
    tv.muted = true;
    tv.addEventListener("pause", function () { if (!autoPausing && !tv.ended) userPaused = true; autoPausing = false; });
    tv.addEventListener("play", function () { userPaused = false; });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) {
      var en = e[0];
      if (en.isIntersecting && en.intersectionRatio >= 0.5) {
        if (tv.paused && !userPaused && !reduced) { var p = tv.play(); if (p && p.catch) p.catch(function () {}); }
      } else if (!tv.paused) { autoPausing = true; tv.pause(); }
    }, { threshold: [0, 0.5] }).observe(tv);
    var deep = $("#deep");
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { deep.classList.toggle("off", !e[0].isIntersecting); }).observe(deep);
    initBubbles(); initWave(); initReveal();
  }
  init();
})();
