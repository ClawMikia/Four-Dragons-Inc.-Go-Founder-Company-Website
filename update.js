/* Pre-launch content: offers, roadmap and updated wording (EN / JA).
   Load this after script.js. */
(() => {
  /* ===== EDIT ME: add, remove or reorder offers ===== */
  const OFFERS = [
    {
      en: ['Watch', 'Warm TV shows that teach and entertain.', 'Cartoons · Anime · Educational and science shows · Family game shows', 'For broadcasters, TV platforms and sponsors'],
      ja: ['観る', '学べて楽しい、温かいテレビ番組。', 'カートゥーン・アニメ・教育／科学番組・家族向けゲーム番組', '放送局・テレビ配信サービス・スポンサー向け']
    },
    {
      en: ['Play Outside', 'Real games to play with real friends.', 'Card and ball games · Treasure hunts · Activity books', 'For parents, schools and toy or book stores'],
      ja: ['外で遊ぶ', '本物の友だちと、本物の遊びを。', 'カード・ボール遊び・宝探し・アクティビティブック', '保護者・学校・玩具店や書店向け']
    },
    {
      en: ['Play Together', 'Community days that get everyone moving.', 'Sports days · Outdoor game fairs · Weekend camps', 'For parents, schools and sponsors'],
      ja: ['みんなで遊ぶ', 'みんなが体を動かす地域イベント。', '運動会・外遊びフェア・週末キャンプ', '保護者・学校・スポンサー向け']
    },
    {
      en: ['Perform and Create', 'Shows and workshops that build confidence.', 'Theater · Dance · Music · Art and craft', 'For parents, schools and cultural sponsors'],
      ja: ['表現して創る', '自信を育てる公演とワークショップ。', '演劇・ダンス・音楽・美術と工作', '保護者・学校・文化支援スポンサー向け']
    },
    {
      en: ['Teach', 'Ready-to-use help for the adults who guide children.', 'Lesson packs · Facilitator training', 'For schools and community centers'],
      ja: ['教える', '子どもを見守る大人のためのサポート。', '授業パック・指導者研修', '学校・地域センター向け']
    }
  ];

  const T = {
    en: {
      notice: 'Internal draft: a guide for our group only. Four Dragons is a planned company, not yet operating.',
      heroEyebrow: 'Planned headquarters: Tokyo, Japan · Decentralized worldwide',
      heroSub: '<strong>Watch a little, play a lot, together.</strong> Entertainment for everyone, at every age, with extra limits to protect young ones.',
      heroSecondary: 'What We Offer',
      navCreations: 'What We Offer',
      navStandards: 'Our Promise',
      navRoadmap: 'Roadmap',
      creationsVol: 'Our Plan',
      creationsTitle: 'What we plan to offer',
      creationsLead: 'Each TV episode will end with a real game to try with friends.',
      audience: '<strong>For everyone, regardless of age.</strong> For children and teenagers there are limits: television and TV-connected screens only, no personal gadgets, and age-appropriate content. Then it is time to go out and play.',
      safety: 'Our events will have trained adult supervision, parental consent and first aid. Children will be filmed only with written parental permission.',
      standardsVol: 'For Parents',
      standardsTitle: 'Our promise to families',
      standardsLead: 'Everything we make should uplift and bring people together. We will never include:',
      roadmapVol: 'Roadmap',
      roadmapTitle: 'Where we are going',
      road1: '<strong>Plan</strong> (we are here): shape the idea and the values.',
      road2: '<strong>Team:</strong> find collaborators and mentors.',
      road3: '<strong>First game day:</strong> try one outdoor event with a school or community group.',
      road4: '<strong>First sample show:</strong> make a short episode and gather feedback.',
      road5: '<strong>Launch:</strong> register the company and grow what families enjoy.',
      footerText: 'Four Dragons Inc. Go (演劇) — Planned in Tokyo, Japan &amp; Decentralized Worldwide',
      familyLead: 'This is our planned family structure. We are all 仲間 (nakama): comrades, friends, family.',
      aikidoLead: 'Warmth. Kindness. Compassion. A planned, optional weekend program, open to families, children and guests.',
      hajime5Text: 'Book clubs, photography groups, or friendly sports and board game tournaments.'
    },
    ja: {
      notice: '社内用の草案：グループ内の指針です。Four Dragons は構想段階の会社で、まだ事業を開始していません。',
      heroEyebrow: '本社予定地：東京 · 世界に分散',
      heroSub: '<strong>少し観て、たくさん遊ぶ、みんなで。</strong>あらゆる年齢の皆さまにエンターテインメントを。お子さまや十代には、守るための制限を設けます。',
      heroSecondary: '提供予定',
      navCreations: '提供予定',
      navStandards: '私たちの約束',
      navRoadmap: 'ロードマップ',
      creationsVol: '私たちの計画',
      creationsTitle: '提供を予定しているもの',
      creationsLead: '各テレビ番組の最後に、友だちと試せる遊びを紹介します。',
      audience: '<strong>年齢を問わず、すべての方へ。</strong>お子さまと十代には制限があります：テレビとテレビ接続画面のみ、個人用の端末は使わない、年齢に合った内容。観たあとは、外で遊びましょう。',
      safety: 'イベントは研修を受けた大人の見守り、保護者の同意、応急手当の体制を整えて行います。撮影は保護者の書面による許可がある場合に限ります。',
      standardsVol: '保護者の皆さまへ',
      standardsTitle: 'ご家族への約束',
      standardsLead: '私たちの作品は、人を励まし、つなぐものです。次の内容は決して含めません：',
      roadmapVol: 'ロードマップ',
      roadmapTitle: 'これからの道のり',
      road1: '<strong>構想</strong>（現在地）：アイデアと価値観を形にする。',
      road2: '<strong>仲間づくり：</strong>協力者とメンターを見つける。',
      road3: '<strong>最初の遊びの日：</strong>学校や地域団体と外遊びイベントを一度開く。',
      road4: '<strong>最初の見本番組：</strong>短いエピソードを作り、感想を集める。',
      road5: '<strong>開業：</strong>会社を登記し、家族に喜ばれるものを育てる。',
      footerText: 'Four Dragons Inc. Go (演劇) — 東京（予定）＆世界に分散',
      familyLead: 'これは私たちが計画している家族の組織です。私たちはみな仲間（nakama）— 戦友、友人、家族です。',
      aikidoLead: '温かさ、優しさ、思いやり。ご家族、お子さま、ゲストが参加できる、任意の週末プログラムを計画しています。',
      hajime5Text: '読書会、写真グループ、スポーツやボードゲームの親睦大会。'
    }
  };

  const html = document.documentElement;

  function el(tag, className, text){
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function render(){
    const lang = html.getAttribute('data-lang') === 'ja' ? 'ja' : 'en';

    Object.entries(T[lang]).forEach(([key, value]) => {
      document.querySelectorAll(`[data-i18n-key="${key}"]`).forEach(node => { node.innerHTML = value; });
    });

    const grid = document.getElementById('offerCards');
    if (grid) {
      grid.replaceChildren(...OFFERS.map(offer => {
        const [title, summary, items, audience] = offer[lang];
        const card = el('article', 'offer-card');
        card.append(el('h3', '', title), el('p', 'offer-summary', summary), el('p', '', items), el('p', 'offer-for', audience));
        return card;
      }));
    }

  }

  render();

  /* runs after script.js has switched the language */
  const langSwitch = document.getElementById('langSwitch');
  if (langSwitch) langSwitch.addEventListener('click', render);
})();
