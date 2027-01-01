/* Pre-launch content: offers, roadmap, contact and updated wording (EN / JA).
   Load this after script.js. */
(() => {
  /* ===== EDIT ME: add your real contact details here ===== */
  const CONTACT_EMAIL = 'christopherleecajes@gmail.com';
  const SOCIAL_LINKS = [];    // e.g. [{ name: 'YouTube', url: 'https://...' }]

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
      heroPrimary: 'Work With Us',
      heroSecondary: 'What We Offer',
      navCreations: 'What We Offer',
      navStandards: 'Our Promise',
      navRoadmap: 'Roadmap',
      navContact: 'Work With Us',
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
      contactVol: 'Partners',
      contactTitle: 'Work with us',
      contactLead: 'Are you a parent, teacher, school, broadcaster, sponsor or investor? We would like to hear from you.',
      contactButton: 'Email Us',
      contactSoon: 'Contact details coming soon.',
      privacy: 'For adults (18+) only. We will use your email only to reply to you.',
      footerText: 'Four Dragons Inc. Go (演劇) — Planned in Tokyo, Japan &amp; Decentralized Worldwide',
      familyLead: 'This is our planned structure, and most roles are still open. We are all 仲間 (nakama): comrades, friends, family.',
      aikidoLead: 'Warmth. Kindness. Compassion. A planned, optional weekend program, open to families, children and guests.',
      navHire: 'Future Hiring',
      hireVol: 'Future Hiring',
      hireTitle: 'How we plan to hire',
      hireLead: 'We are not hiring yet. This is how we intend to welcome people once the company launches.',
      hireStep1Title: 'Send a resume',
      hireStep1Text: 'A resume will be required. If you cannot make one, we will help. Please do not send one yet.',
      hajime5Text: 'Book clubs, photography groups, or friendly sports and board game tournaments.'
    },
    ja: {
      notice: '社内用の草案：グループ内の指針です。Four Dragons は構想段階の会社で、まだ事業を開始していません。',
      heroEyebrow: '本社予定地：東京 · 世界に分散',
      heroSub: '<strong>少し観て、たくさん遊ぶ、みんなで。</strong>あらゆる年齢の皆さまにエンターテインメントを。お子さまや十代には、守るための制限を設けます。',
      heroPrimary: 'ご協力のお願い',
      heroSecondary: '提供予定',
      navCreations: '提供予定',
      navStandards: '私たちの約束',
      navRoadmap: 'ロードマップ',
      navContact: '協力する',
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
      contactVol: 'パートナー募集',
      contactTitle: '一緒に取り組みませんか',
      contactLead: '保護者、先生、学校、放送局、スポンサー、投資家の皆さま、ぜひお声をお聞かせください。',
      contactButton: 'メールを送る',
      contactSoon: '連絡先は近日公開します。',
      privacy: '18歳以上の大人の方のみご連絡ください。メールアドレスは返信のためだけに使用します。',
      footerText: 'Four Dragons Inc. Go (演劇) — 東京（予定）＆世界に分散',
      familyLead: 'これは予定している組織図で、多くの役割はまだ募集前です。私たちはみな仲間（nakama）— 友であり、家族です。',
      aikidoLead: '温かさ、優しさ、思いやり。ご家族、お子さま、ゲストが参加できる、任意の週末プログラムを計画しています。',
      navHire: '今後の採用',
      hireVol: '今後の採用',
      hireTitle: '予定している採用の方法',
      hireLead: '現在、採用は行っていません。開業後に皆さまを迎えるための方針です。',
      hireStep1Title: '履歴書を送る',
      hireStep1Text: '履歴書が必要になる予定です。作れない場合はお手伝いします。まだ送らないでください。',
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

    const actions = document.getElementById('contactActions');
    if (actions) {
      actions.replaceChildren();
      if (CONTACT_EMAIL) {
        const button = el('a', 'btn btn-primary', T[lang].contactButton);
        button.href = `mailto:${CONTACT_EMAIL}`;
        actions.append(button);
      } else {
        actions.append(el('p', 'contact-soon', T[lang].contactSoon));
      }
      SOCIAL_LINKS.forEach(link => {
        const a = el('a', 'btn btn-ghost', link.name);
        a.href = link.url;
        a.target = '_blank';
        a.rel = 'noopener';
        actions.append(a);
      });
    }
  }

  render();

  /* runs after script.js has switched the language */
  const langSwitch = document.getElementById('langSwitch');
  if (langSwitch) langSwitch.addEventListener('click', render);
})();
