import type { Locale } from './types';

const ja: Locale = {
  code: 'ja',
  label: '日本語',
  htmlLang: 'ja',
  meta: {
    siteTitle: 'ヌルダナ・トゥルルベコワ — ポートフォリオ',
    home: {
      title: 'ヌルダナ・トゥルルベコワ — ホーム',
      description:
        'KBTUビジネス情報システム学科のヌルダナ・トゥルルベコワのポートフォリオ。自己紹介、Saneliaと「Ғақлия ғаламы」のプロジェクト、コラージュ。',
    },
    about: {
      title: '自己紹介 — ヌルダナ・トゥルルベコワ',
      description:
        'KBTUビジネス情報システム学科3年生。バイオインフォマティクス、アバイ研究、ワクチン研究データの統計解析に関心があります。',
    },
    projects: {
      title: 'プロジェクト — ヌルダナ・トゥルルベコワ',
      description:
        'RとR Markdownによる授業プロジェクトSaneliaと、ヌルダナが率いたチーム雑誌「Ғақлия ғаламы」。',
    },
    sanelia: {
      title: 'Sanelia — ヌルダナ・トゥルルベコワ',
      description:
        'Saneliaの個別ケース。RStudioでRとR Markdownを使い、教育データの拡張期血圧をベースラインと28日目で記述的に比較した授業プロジェクトです。',
    },
    gakliya: {
      title: '「Ғақлия ғаламы」 — ヌルダナ・トゥルルベコワ',
      description:
        '「Ғақлия ғаламы」の個別ケース。ヌルダナが12人のチームを率い、プレゼンテーションの司会を務めたアバイ研究の雑誌プロジェクトです。',
    },
    collages: {
      title: 'コラージュ — ヌルダナ・トゥルルベコワ',
      description:
        'CanvaとPicsartで制作するデジタルコラージュ。デヴィッド・リンチと『ツイン・ピークス』の影響。StudEx探偵クイズ用のGenius Cupポスター。',
    },
    contact: {
      title: '連絡先 — ヌルダナ・トゥルルベコワ',
      description: 'ヌルダナ・トゥルルベコワのGitHubとLinkedIn、およびプライバシーに関する簡単な声明。',
    },
  },
  nav: {
    home: 'ホーム',
    about: '自己紹介',
    projects: 'プロジェクト',
    collages: 'コラージュ',
    contact: '連絡先',
    language: '言語',
    primary: 'メインナビゲーション',
  },
  common: {
    backHome: 'ホームへ戻る',
    backProjects: 'プロジェクトへ戻る',
    skipToContent: '本文へスキップ',
    figureCaption: '写真',
    assetSlotNote:
      'これは画像の予約スペースです。実際のファイルはまだ追加されていないため、ここでは画像を読み込みません。',
    footer: '© 2026 Nurdana Turlybekova · KBTU ソフトウェア工学 · TSIS #01',
  },
  home: {
    greeting: 'はじめまして、',
    intro:
      'KBTUビジネス情報システム学科の3年生です。きれいなデータ、静かなデザイン、そして実際に読まれる雑誌が好きです。',
    viewSanelia: 'Saneliaを見る',
    viewCollages: 'コラージュを見る',
    featuredTitle: '注目',
    saneliaCard: 'Sanelia — 教育データを使ったRの授業プロジェクト。',
    collagesCard: 'コラージュ — CanvaとPicsartで作るデジタルフォトコラージュ。',
    open: '開く',
  },
  about: {
    heading: '自己紹介',
    paragraphs: [
      'KBTUビジネス情報システム学科の3年生、ヌルダナ・トゥルルベコワです。',
      '大学入学前はジェトゥサイのアフメト・バイトゥルスヌル学校に通っていました。',
      '授業のほかには、バイオインフォマティクスとアバイ研究に関心があります。',
      '将来はワクチン研究データの統計解析に取り組みたいと考えています。',
    ],
    factsTitle: '基本情報',
    facts: [
      { label: '大学', value: 'KBTU(カザフ英国技術大学)' },
      { label: '学科', value: 'ビジネス情報システム、3年次' },
      { label: '出身校', value: 'アフメト・バイトゥルスヌル学校(ジェトゥサイ)' },
      { label: '関心分野', value: 'バイオインフォマティクス、アバイ研究、ワクチン研究データの統計解析' },
    ],
  },
  projects: {
    heading: 'プロジェクト',
    sanelia: {
      name: 'Sanelia',
      role: '授業プロジェクト',
      paragraphs: [
        'Saneliaは教育データを使った授業プロジェクトです。',
        'RStudioでRとR Markdownを使用し、ベースライン時と28日目の拡張期血圧を可視化しました。',
        '比較は記述的なものとして示しており、因果関係の主張はしていません。',
      ],
      chartCaption: '拡張期血圧:ベースラインと28日目(記述的な比較)',
      toolsLabel: '使用ツール',
      tools: ['R', 'R Markdown', 'RStudio'],
      openCase: 'Saneliaのケースを見る',
    },
    gakliya: {
      name: '「Ғақлия ғаламы」',
      role: 'チーム雑誌プロジェクト',
      paragraphs: [
        'この雑誌プロジェクトでは12人のチームを率いました。',
        '雑誌の内容を計画し、各メンバーの得意分野に応じて作業を割り振りました。',
        'また、開幕の台本を書き、プレゼンテーションの司会を務めました。',
      ],
      toolsLabel: '役割',
      tools: ['チームリーダー(12人)', 'コンテンツ計画', '作業割り振り', '開幕台本', 'プレゼン司会'],
      openCase: '雑誌のケースを見る',
    },
    figureCaption: 'グラフ',
  },
  collages: {
    heading: 'コラージュ',
    paragraphs: [
      'CanvaとPicsartでデジタルコラージュを制作しています。',
      'デヴィッド・リンチと『ツイン・ピークス』の影響を受けています:静かなフレーム、突然の色、不思議な静けさ。',
      '下のGenius CupポスターはStudEx探偵クイズのために制作しました。',
    ],
    geniusCupTitle: 'Genius Cup',
    geniusCupText: 'StudEx探偵クイズ用に制作したポスター。',
    galleryLabel: 'コラージュギャラリー',
    stripCaption: 'プリクラ風フォトストリップ',
  },
  contact: {
    heading: '連絡先',
    intro: 'ご連絡は下記のプロフィールからお願いします。',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    privacyTitle: 'プライバシーに関する声明',
    privacyText:
      '本サイトはログインもデータベースも問い合わせフォームもない静的なウェブサイトです。個人情報の収集、保存、送信は一切行いません。このページにあるリンクは、公開しているGitHubとLinkedInのプロフィールへのリンクのみで、それぞれ各サービスのプライバシーポリシーが適用されます。',
  },
  a11y: {
    portraitAlt: 'ヌルダナ・トゥルルベコワのポートレート',
    portraitCaption: 'ヌルダナ・トゥルルベコワのセルフポートレート',
    saneliaChartAlt: 'Saneliaの授業プロジェクトで、ベースラインと28日目の拡張期血圧の分布を比較するグラフ',
    saneliaChartCaption: 'Saneliaのグラフ:ベースラインと28日目の拡張期血圧(記述的な比較)',
    gakliyaCoverAlt: 'アバイ研究のチームプロジェクト「Ғақлия ғаламы」の雑誌表紙',
    gakliyaCoverCaption: '「Ғақлия ғаламы」雑誌の表紙',
    gakliyaTeamAlt: '「Ғақлия ғаламы」雑誌プロジェクトのチーム写真',
    gakliyaTeamCaption: 'プレゼンテーション後の「Ғақлия ғаламы」チーム',
    gakliyaSlideAlt:
      '星空を背景にした「Ғақлия ғаламы」のプレゼンテーションスライド。上部に01から12までの番号付きカードが並び、中央下に「13 Оқырманның ісі」と書かれた金色のカードが配置されている',
    gakliyaSlideCaption: '「Ғақлия ғаламы」 — 第13章プレゼンテーションスライド（「Оқырманның ісі」）',
    geniusCupAlt: 'StudEx探偵クイズのために制作したGenius Cupポスター',
    geniusCupCaption: 'StudEx探偵クイズ用のGenius Cupポスター',
    twinPeaksAlt:
      '『ツイン・ピークス』をテーマにした深紅のハーフトーン・デジタルコラージュ。片目に赤いバラの切り抜きを重ねたローラ・パーマーの叫ぶ肖像、繰り返される筆記体の文字、左下の暗いハーフトーンの人物像が配置されている',
    twinPeaksCaption: '『ツイン・ピークス』 — 深紅のハーフトーン・コラージュ',
    blueRoseAlt:
      '白地に構成されたシュルレアリスム風のデジタルコラージュ。赤い唇の人物像、頭上の頭蓋骨と青いバラ、「WARNING You are being WATCHED」の黄色い標識、ピンクの花、鉱石、ストライプのトップス、星柄の靴下、額縁入りの銀色の目、緑の狩猟フリーズが配置されている',
    blueRoseCaption: 'ブルー・ローズ — シュルレアリスム肖像コラージュ',
    swansAlt:
      '向かい合う二羽の白い白鳥とメッセージが書かれたピンクのカードを中心に、宝石のような蝶、白黒のフォトストリップ、本を読む人物、白い子猫、積み重ねた本、リンゴの切り身、ユニコーン、金色の装飾をあしらったデジタルコラージュ',
    swansCaption: '白鳥 — ピンクのスクラップブック・コラージュ',
    texturesAlt:
      'ピンクの装飾模様を両側に配した質感コラージュ。上部にゼブラ柄・羽毛・ダルメシアン柄の3つの見本、中央に紫や黒・茶の水彩の帯、下部にバラ装飾の鏡、宝石付きバングル、赤いラズベリーが並ぶ',
    texturesCaption: 'テクスチャ — 水彩と質感のコラージュ',
  },
};

export default ja;
