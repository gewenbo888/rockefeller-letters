import { Bi } from "./lang";

/* ============================================================
   BOOK METADATA + HERO
   ============================================================ */
export const BOOK = {
  title:     { en: "Thirty-Eight Letters to a Son",                                 zh: "洛克菲勒留给儿子的38封信" },
  subtitle:  { en: "A bilingual reading of the Chinese self-help classic attributed to John D. Rockefeller", zh: "对一部托名洛克菲勒的中文自助经典的双语读本" },
  attributed:{ en: "Attributed to John D. Rockefeller (1839–1937)", zh: "署名 约翰·D·洛克菲勒（1839–1937）" },
  publisher: { en: "Jiuzhou Press (九州出版社), Chinese edition",                  zh: "九州出版社（中文版）" },
  caveat:    { en: "The book is a beloved Chinese self-help classic. Its presentation as authentic Rockefeller correspondence is historically disputed; most scholars treat the 38 letters as Chinese wisdom literature in epistolary form rather than as a primary source.", zh: "本书是中文世界广受喜爱的自助经典。然而，它作为洛克菲勒真迹的呈现，在史学上是有争议的；多数学者把这 38 封信视为以书信体写就的中文劝世文学，而非原始史料。" },
};

export const HERO = {
  kicker: { en: "A Reading of the 38 Letters", zh: "三十八封信 · 读本" },
  title:  { en: "Dear John —", zh: "亲爱的儿子约翰——" },
  title2: { en: "let me tell you what I would have wanted to know.", zh: "让我告诉你那些我希望自己当年就懂得的事。" },
  lede: {
    en: "Thirty-eight short letters of practical, sometimes pitiless, paternal wisdom — on diligence, humility, ambition, money, partnership, patience, and refusing to be ordinary. A bilingual scholarly companion: each letter paired with its original Chinese, four 'classical maxims' that head it in the book, a concise English summary, and a one-line takeaway you can carry into the morning. Five thematic rooms — Mind · Stratagem · Cultivation · Wealth · Standing in the World — let you read by question instead of by sequence.",
    zh: "三十八封简短、务实、有时也颇为冷峻的家书——关于勤奋、谦卑、抱负、金钱、合作、忍耐，以及拒绝平庸。这是一份双语的学术陪读：每一封配上原文中文、书中开篇的四句「经典格言」、一段简洁的英文撮要，以及一句可以带进明天清晨的「一句话要点」。五个主题分室——心法 · 谋略 · 修身 · 财道 · 立世——让你按问题阅读，而不必按顺序阅读。",
  },
  scrollHint: { en: "Open the first letter", zh: "翻开第一封" },
};

export const TICKER: Bi[] = [
  { en: "Diligence",       zh: "勤奋" },
  { en: "Humility",        zh: "谦卑" },
  { en: "Ambition",        zh: "抱负" },
  { en: "Discipline",      zh: "自律" },
  { en: "Patience",        zh: "忍耐" },
  { en: "Decision",        zh: "决断" },
  { en: "Partnership",     zh: "合作" },
  { en: "Self-loyalty",    zh: "忠于自己" },
  { en: "Strategy",        zh: "策略" },
  { en: "Persistence",     zh: "坚持" },
  { en: "Responsibility",  zh: "责任" },
  { en: "Wealth as duty",  zh: "财富即责任" },
  { en: "Profit without greed", zh: "不贪而利" },
  { en: "Refusing excuses",zh: "拒绝借口" },
  { en: "Courage",         zh: "胆识" },
];

/* ============================================================
   FOREWORD (the book's 前言 + the authorship caveat)
   ============================================================ */
export const FOREWORD = {
  id: "foreword",
  num: "0",
  title: { en: "On Reading These Letters Honestly", zh: "如何诚实地读这些信" },
  sub:   { en: "What the book is, what it is not, and why it has been useful anyway",  zh: "本书是什么、不是什么，以及它为何仍然有用" },
  body: {
    en: "John D. Rockefeller Sr. (1839–1937) was the world's first billionaire — a man whose Standard Oil company at one point controlled around ninety percent of American refining, and who in old age gave away more than half a billion dollars. He left letters, business correspondence, and the famous 1909 reminiscence 'Random Reminiscences of Men and Events.' He did not leave the 38 letters in this book. The collection is a Chinese-language compilation — widely loved, frequently quoted in Chinese business culture, and almost certainly composed by an editor for popular publication rather than translated from authentic family correspondence. Read this way, the letters are still worth opening. They concentrate, in a paternal voice the Chinese tradition knows how to listen to, a hard-edged, sometimes uncomfortable doctrine of self-reliance, diligence, and the moral seriousness of work. Treat the 'Dear John' as the form, not the source. What you are reading is wisdom literature that put on a costume — and the wisdom, like wisdom often does, traveled.",
    zh: "约翰·D·洛克菲勒（1839–1937）是世界上第一位亿万富翁——他的标准石油公司在巅峰时期掌控了美国约九成的炼油业，而他在晚年捐出了超过五亿美元。他留下了大量信件、商业函件，以及著名的 1909 年回忆录《人与事的随想》。他并没有留下本书中的这三十八封信。这部合集是一部中文世界的汇编——广受欢迎、在华商业文化中频频被引——而它几乎可以肯定是由编者为大众出版而撰，并非译自真迹家书。这样去读，这些信仍值得翻开。它们以一种「中国传统格外懂得聆听」的父辈口吻，浓缩了一套硬朗、有时让人不适的自立、勤奋以及工作之严肃伦理的教义。把「亲爱的儿子」当作一种形式，而非一份来源。你正在读的，是一部穿上了戏装的劝世文学——而智慧，如智慧常常做的那样，借此远行。",
  },
};

/* ============================================================
   FIVE THEMATIC ROOMS
   ============================================================ */
export type Room = { num: string; id: string; title: Bi; sub: Bi; intro: Bi; range: [number, number]; accent: string };

export const ROOMS: Room[] = [
  {
    num: "I", id: "room-mind", range: [1, 9], accent: "#d4af55",
    title: { en: "I · The Mind",                  zh: "一 · 心法" },
    sub:   { en: "Letters 1–9 · attitude, humility, decision, mental fortitude, loyalty to oneself", zh: "第 1–9 封 · 态度、谦卑、决断、心力、忠于自己" },
    intro: {
      en: "The opening nine letters are about the room before the room — the orientation a young person needs before any deal, any strategy, any market. Suffer purposefully. Don't sell yourself cheap. Decide. Place the bet. Bear the silence between decision and result. The book's first claim is that this inner architecture is the precondition for everything else; without it, no plan survives contact with a hard morning.",
      zh: "开篇九封，谈的是「房间之前的房间」——一个年轻人在任何买卖、任何策略、任何市场之前所需要的姿态。有目的地吃苦。不要把自己贱卖。要决断。下你的注。承担「下注与结果之间」的那段沉默。本书最初的论断是：这一份内部建筑，是其它一切的前提；没有它，没有任何计划能在艰难的清晨里活下来。",
    },
  },
  {
    num: "II", id: "room-strategy", range: [10, 16], accent: "#c4304a",
    title: { en: "II · The Stratagem",            zh: "二 · 谋略" },
    sub:   { en: "Letters 10–16 · planning luck, competition, alliance, vigilance, purpose-led action", zh: "第 10–16 封 · 谋运、竞争、合作、防微、目的引领" },
    intro: {
      en: "Once a person can stand, the question becomes how to move. The middle stretch reads like a quiet primer on strategy — luck is not a gift but a position you maneuver into; competition is not a curse but the thing that pulls the best out of you; the right partner is rarer and more valuable than the right deal. A few of these letters are uncomfortable on purpose — they are about turning insult into propulsion, refusing pity, watching for the small leak that sinks the ship.",
      zh: "一个人一旦能站稳，问题便变成「如何动」。中段读起来像是一部安静的策略入门——运气不是礼物，而是你机动而入的位置；竞争不是诅咒，而是能把你最好那一面拉出来之物；好的伙伴比好的买卖更稀缺、更贵重。其中几封是有意让人不适的——它们关于把侮辱变作动力、拒绝怜悯、提防那一处让船沉没的小漏。",
    },
  },
  {
    num: "III", id: "room-cultivation", range: [17, 23], accent: "#2eb88c",
    title: { en: "III · The Cultivation",         zh: "三 · 修身" },
    sub:   { en: "Letters 17–23 · patience, conviction, thoroughness, the long view, refusing excuses", zh: "第 17–23 封 · 忍耐、信念、尽心、远观、拒绝借口" },
    intro: {
      en: "The third room is the slowest and, on a long enough timeline, the most consequential. Impulse destroys; patience is steel. Belief is the gold, success and failure are the furnace. Every problem deserves a thorough hand, not just an honest one. Excuses are the ants that bring down the dyke — and the deep insult to oneself disguised as kindness to one's own limits. Read these seven together and a single discipline emerges: do not let yourself off the hook.",
      zh: "第三间屋子是最慢的——而在足够长的时间线上，是最有分量的。冲动会毁人；忍耐则刚。信念是金，成败是炉。每一桩问题都值得一手「彻底」，而不只是「诚实」。借口是把堤坝蚁穴搬运过来的蚂蚁——是「以「对自己界限的慈悲」为伪装的深层自侮」。把这七封同读，浮出的是一项单一的修炼：不要轻易放过自己。",
    },
  },
  {
    num: "IV", id: "room-wealth", range: [24, 31], accent: "#d4af55",
    title: { en: "IV · The Way of Wealth",        zh: "四 · 财道" },
    sub:   { en: "Letters 24–31 · diligence, wealth as duty, the next dawn, no free lunch, money as servant", zh: "第 24–31 封 · 勤、富之责、新日、无白食、钱为我用" },
    intro: {
      en: "Now the book turns to money — and the surprise of this stretch is how little it is about money. Wealth is treated as a by-product of right relation: diligent enough hands, an attitude trained out of self-pity, a refusal of the moral comfort of complaint, and a deep, almost monastic conviction that creating value for others is the same act as becoming rich. Money is to be put to work, not stared at; it is a servant, not the household head. This is the book's central paradox: the loudest letters about getting rich are the quietest about money.",
      zh: "现在书走到了钱——这一段最令人意外的，是它有多么少地关乎钱。财富被作为「关系摆正」的副产品来对待：足够勤的手、被训练出去自怜的姿态、对「抱怨之道德安慰」的拒绝，以及一种近乎修道院式的深信：「为他人创造价值」与「自己成为富人」是同一桩动作。钱要被支使去做工，不是被盯着；它是仆人，不是家长。这就是本书的中心悖论：那几封最大声地讲「致富」的信，关于钱本身却最为安静。",
    },
  },
  {
    num: "V", id: "room-world", range: [32, 38], accent: "#8a5bb3",
    title: { en: "V · Standing in the World",     zh: "五 · 立世" },
    sub:   { en: "Letters 32–38 · spirit, ethics, employer–employee, self as capital, ambition, courage",   zh: "第 32–38 封 · 精神、伦理、雇主员工、以己为本、抱负、胆识" },
    intro: {
      en: "The last stretch ranges from how to feed the soul through what one owes one's people, and ends on the oldest piece of advice in any language: the prize is past the door you are afraid to walk through. Two letters here are deliberately hard — the one warning that kindness is not always the right move, and the one insisting that profit, not goodwill, is the structure that lets a company keep paying anyone at all. The closing letter rhymes with the first: enter the tiger's den. The frightening room is where the cubs live.",
      zh: "最后一段，从「如何喂养灵魂」一路谈到「人对自家人的亏欠」，并以任何语言里最古老的一条建议作结：奖赏，在那扇你不敢走过的门之后。这里有两封是被有意写得「硬」的——一封提醒「善心未必时时是对的招」，一封坚持「让一家公司还能继续给任何人发薪的结构，是利润，而非好心」。收尾那封，与开篇押了同一个韵：入虎穴。那个你害怕的房间，才是虎子所居之处。",
    },
  },
];

/* ============================================================
   THE 38 LETTERS
   ============================================================ */
export type Letter = {
  num: number;            // 1–38
  id: string;
  roomId: string;
  date: string;           // e.g. "October 9, 1890" (as printed in the book)
  title: Bi;              // the dichotomy/couplet, in both languages
  maxims: Bi[];           // the 4 "经典格言" listed at the top of each letter
  summary: Bi;            // 1-paragraph English summary + Chinese paraphrase
  takeaway: Bi;           // one-line carry-out
};

export const LETTERS: Letter[] = [
  // ───────────── ROOM I — The Mind (letters 1–9) ─────────────
  {
    num: 1, id: "letter-01", roomId: "room-mind", date: "October 9, 1890",
    title: { en: "Hide your brightness", zh: "大智若愚，韬光养晦" },
    maxims: [
      { en: "Those who never knew misfortune are the truly unfortunate.",                            zh: "那些没有过不幸经历的人才是更不幸的人。" },
      { en: "Praise a dull pig enough, and even it will climb a tree.",                               zh: "将一头蠢笨的猪夸奖一番，它也是可以爬上树去的。" },
      { en: "The categories of knowledge can fetter the wings of your scattering thought.",           zh: "知识的条条框框可能会束缚住你纷飞的思想翅膀。" },
      { en: "Every time we say 'I don't know' is a great hinge in our life.",                         zh: "每一次说不懂，就会成为我们人生的一个巨大转折点。" },
    ],
    summary: {
      en: "Father is leaving on a trip and writes to his Brown-educated son: knowledge is empty if not enacted; books are written in towers; the practical power you will need is forged only by walking through hardship on your own feet. Be willing to suffer on purpose — and consult Mr. Gates when in doubt.",
      zh: "父亲要远行，写信给布朗大学毕业的儿子：知识若不付诸行动便是空的；书本是象牙塔里写出来的；你真正需要的实行能力，只在亲身走过艰难时被熔铸。要肯有意地去吃苦——遇事多请教盖兹先生。",
    },
    takeaway: { en: "Suffer on purpose. The school of trouble graduates the only adults who count.",  zh: "有目的地吃苦。困苦之学，才是真正出师的学校。" },
  },
  {
    num: 2, id: "letter-02", roomId: "room-mind", date: "July 19, 1897",
    title: { en: "Do not yield. Challenge yourself.",            zh: "不甘示弱，挑战自我" },
    maxims: [
      { en: "The size of a person's thinking is directly proportional to the size of their achievement.", zh: "一个人思想的大小和他成就的大小是成正比例的。" },
      { en: "Attitude is our closest companion — and our hardest enemy to conquer.",                     zh: "态度是我们最要好的伴侣，同时也是我们最难制服的敌人。" },
      { en: "We cannot steer the wind, but we can steer our own sail.",                                  zh: "在人生大海中，我们无法左右风向，但是我们却可以掌控自己的风帆。" },
      { en: "The self is far stronger than the self we imagine.",                                        zh: "你自身远比你想象中强大。" },
    ],
    summary: {
      en: "Speaking to the students of the University of Chicago, the father says greatness is measured not in height, weight, credential, or birth, but in the size of one's thinking. The deepest weakness in human nature is to undersell ourselves; the deepest discipline is to refuse to.",
      zh: "在芝加哥大学的学生面前，父亲说：伟大不以身高、体重、学历、出身衡量，而以思想的大小衡量。人性中最深的弱点，是把自己贱卖；最深的修炼，是拒绝这样做。",
    },
    takeaway: { en: "Never sell yourself cheap. The size of your thinking is the ceiling of your life.", zh: "切莫贱卖自己。你想得多大，你就能活多大。" },
  },
  {
    num: 3, id: "letter-03", roomId: "room-mind", date: "July 20, 1897",
    title: { en: "Where you start is not where you finish.",     zh: "起点高低，终点未必" },
    maxims: [
      { en: "Destiny's direction depends on a person's actions, not their birth.",                     zh: "命运的方向取决于一个人的行动，而不取决于一个人的出身。" },
      { en: "Born to privilege but no force of one's own is the waste of a man.",                       zh: "身享特权却毫无一力的人是废物。" },
      { en: "Wealth is not hereditary, nor is failure.",                                                zh: "永远也没有穷富世袭和成败世袭之说。" },
      { en: "God gave each person two feet so as to walk an uncommon road.",                            zh: "上帝赐给每个人一双脚，为的是让大家能够靠它走出一条不平凡的路。" },
    ],
    summary: {
      en: "The son must not lean on his father forever. The equality of citizenship is real in law; it is not real in wealth or culture. But neither is poverty hereditary. The father, born poor, built his empire from a five-dollar-a-week bookkeeper's wage. The high start is a gift; whether the finish is high is the son's own task.",
      zh: "儿子不能永远靠在父亲的肩上。法律意义上的平等是真的；财富与文化上的平等不是。但贫穷也不是世袭的。父亲出身寒微，从每周五美元的簿记员起步，建起了石油王国。「高起点」是礼物；能否高终点，是儿子自己的功课。",
    },
    takeaway: { en: "Your starting line is a gift. Your finish line is a verdict on what you did with it.", zh: "起点是礼物；终点是对你「如何用礼物」的判词。" },
  },
  {
    num: 4, id: "letter-04", roomId: "room-mind", date: "December 31, 1900",
    title: { en: "Heaven or hell — the difference is attitude.", zh: "天堂地狱，态度之差" },
    maxims: [
      { en: "The mind moves before the world does.",                                                    zh: "心动先于世动。" },
      { en: "Despair builds a hell that even gold cannot heat.",                                        zh: "绝望砌出的地狱，黄金也不能为之取暖。" },
      { en: "Optimism is not foolishness; it is the working tool of a serious person.",                 zh: "乐观不是傻气，它是认真之人的工作工具。" },
      { en: "What you decide to see, you decide to inhabit.",                                           zh: "你决定要看见什么，你便决定要栖身何处。" },
    ],
    summary: {
      en: "Two clerks lose the same client on the same day. One goes home and weeps; the other goes home and plans tomorrow. The world they wake into looks identical and is not. The difference between heaven and hell — the father insists — is, almost embarrassingly often, simply the attitude of the person passing through it.",
      zh: "两个伙计在同一天丢掉了同一个客户。一个回家落泪；另一个回家计划明天。第二天他们醒来的世界看上去一样——其实不一样。天堂与地狱之差——父亲坚持说——几乎令人难堪地，常常只是穿行其间之人的态度。",
    },
    takeaway: { en: "Two people stand in the same morning; only one of them is in heaven.",              zh: "同一个早晨里站着两个人；只有其中一个在天堂。" },
  },
  {
    num: 5, id: "letter-05", roomId: "room-mind", date: "May 26, 1903",
    title: { en: "Decide swiftly. Act now.",                     zh: "当机立断，当下行动" },
    maxims: [
      { en: "Time is the only currency that never returns.",                                            zh: "时间是唯一不会回来的货币。" },
      { en: "Indecision is a decision — almost always the wrong one.",                                  zh: "犹豫也是一种决定——几乎总是错的那个。" },
      { en: "The man who acts first lives in a country the man who hesitates has never visited.",        zh: "先行动者所栖之国，犹豫者未尝得入。" },
      { en: "A small action today beats a perfect plan tomorrow.",                                       zh: "今日一小步，胜过明日的完美计划。" },
    ],
    summary: {
      en: "Hesitation is expensive. The father warns his son against the seduction of 'one more piece of information,' which is almost always the disguise that paralysis wears. Make the decision in the room you are in. The next room will give you new information; treat it as new, and decide again.",
      zh: "犹豫的代价极高。父亲告诫儿子，要警惕「再多一条信息就好」的诱惑——那几乎总是瘫痪披的戏装。在你此刻所在的房间里做决定。下一个房间会给你新信息；把它当新的，再决定一次。",
    },
    takeaway: { en: "Decide in the room you are in. The next room gives different information, not better.", zh: "在你此刻所在的房间里做决定。下一间屋子给的是「不同」的信息，不是「更好」的。" },
  },
  {
    num: 6, id: "letter-06", roomId: "room-mind", date: "September 22, 1903",
    title: { en: "Luck visits by chance; only the bold seize it.", zh: "幸运偶降临，有胆方乘机" },
    maxims: [
      { en: "Opportunity is a door that has always been left unlocked.",                               zh: "机会是一扇早就没上锁的门。" },
      { en: "Boldness is the price of admission.",                                                       zh: "胆识是入场费。" },
      { en: "Luck rewards motion, never stillness.",                                                     zh: "运气只酬动者，不酬静者。" },
      { en: "Refuse the door once, and the next door is harder.",                                       zh: "一次拒门，下一扇门便更难。" },
    ],
    summary: {
      en: "The father does not believe luck is random. He believes luck is what happens when readiness meets motion. The timid mistake luck for a gift bestowed on someone else; the bold see it as a door that is briefly ajar in front of everyone, and recognize that walking through is itself the skill.",
      zh: "父亲不信运气是随机的。他信：运气是「准备」与「行动」相遇时所发生之事。胆怯之人把运气误作赐给别人的礼物；有胆识之人把它视作「在每个人面前都短暂虚掩」的一扇门，并意识到——「走过去」本身，就是技艺。",
    },
    takeaway: { en: "Luck is a door — open to all, walked through by few.",                              zh: "运气是一扇门——对所有人敞开，被少数人走过。" },
  },
  {
    num: 7, id: "letter-07", roomId: "room-mind", date: "January 4, 1904",
    title: { en: "See far. Place the bet.",                       zh: "遥望前途，抛掷赌注" },
    maxims: [
      { en: "A businessman is a bettor with a memory.",                                                  zh: "商人是有记忆的赌徒。" },
      { en: "Don't bet the rent. Don't bet the soul.",                                                   zh: "不要押上房租；不要押上灵魂。" },
      { en: "The size of the bet should match the size of the conviction.",                              zh: "下注的大小，应配得上确信的大小。" },
      { en: "After the bet, no whining.",                                                                zh: "押下之后，不可哭嚷。" },
    ],
    summary: {
      en: "Every important decision is a bet. The father does not romanticize this; he insists on it as a craft. Sober about probability, ruthless about position-sizing, accepting of loss when it comes, and above all silent about the outcome until the verdict actually arrives.",
      zh: "每一个重要决定都是一次下注。父亲不浪漫化它；他坚持把它视为一门手艺。对概率清醒、对仓位狠厉、对损失到来时坦然接受，最重要的——在结果真正揭晓之前，对结果保持沉默。",
    },
    takeaway: { en: "Bet in proportion to conviction. After the bet, stop talking.",                     zh: "下注与确信对等。下注之后，不再多言。" },
  },
  {
    num: 8, id: "letter-08", roomId: "room-mind", date: "October 7, 1904",
    title: { en: "Mental collapse is the real horror.",            zh: "精神崩溃，实为可怖" },
    maxims: [
      { en: "Defeat is not what destroys a person; surrender is.",                                       zh: "击败你的不是「失败」，是「投降」。" },
      { en: "Rest is the long-form name of resilience.",                                                  zh: "休息，是「坚韧」之长名。" },
      { en: "The mind is the first asset and the last asset.",                                            zh: "心是第一资产，也是最后资产。" },
      { en: "Walk away to come back.",                                                                    zh: "走开，是为了回来。" },
    ],
    summary: {
      en: "Loss is recoverable. Bankruptcy is recoverable. A broken nervous system is the real ruin. The father tells his son to fear less what the market does and more what fear does to the man inside it — to guard sleep, walks, family hours, the long horizon. The mind, lost, takes the rest of the empire with it.",
      zh: "钱损可恢复；破产可恢复；神经一断却是真正的废墟。父亲告诉儿子，少怕「市场之所为」，多怕「恐惧对那市场里的人之所为」——要守好睡眠、散步、家人相处、长视域。心，一旦失守，余下的帝国会跟着失守。",
    },
    takeaway: { en: "Guard the mind. The market can be replaced; the nervous system cannot.",            zh: "守好你的心。市场可替换，神经系统不可。" },
  },
  {
    num: 9, id: "letter-09", roomId: "room-mind", date: "April 28, 1905",
    title: { en: "Be true to yourself — and great things follow.", zh: "忠于自己，方成大事" },
    maxims: [
      { en: "An imitator's success is, at best, a small life.",                                          zh: "模仿者的成功，至多是一桩小日子。" },
      { en: "What you fundamentally are, no one else can sell.",                                          zh: "你根本上是什么，别人卖不了。" },
      { en: "Compromise on tactics; never on the spine.",                                                 zh: "战术可让，脊梁不可让。" },
      { en: "Your most original opinion is your most defensible position.",                              zh: "你最原创的见解，就是你最可守的阵地。" },
    ],
    summary: {
      en: "The world rewards conformity and remembers individuality. The father warns the son that fitting in is the easiest way to disappear, and that the things that will mark him out — judgment, taste, principle — are exactly the things the crowd will press him to file off. Keep them.",
      zh: "世界奖励合群，却记得个体。父亲告诫儿子：合群是消失最容易的方式；而日后能让他被记住的——判断、品位、原则——恰恰是人群会逼他磨平的东西。把它们留下。",
    },
    takeaway: { en: "The crowd files off what makes you visible. Refuse the file.",                      zh: "人群会磨平让你可见的那一面。拒绝那把锉。" },
  },

  // ───────────── ROOM II — The Stratagem (letters 10–16) ─────────────
  {
    num: 10, id: "letter-10", roomId: "room-strategy", date: "June 15, 1905",
    title: { en: "Plan luck. Engineer it.",                       zh: "运筹帷幄，策划运气" },
    maxims: [
      { en: "Luck is the residue of design.",                                                            zh: "运气，是设计所留下的残渣。" },
      { en: "Position yourself where the door is likely to open.",                                       zh: "站在门最有可能开启之处。" },
      { en: "The lucky person is the careful person at the right corner.",                              zh: "运气好者，是「在对的拐角处的细心人」。" },
      { en: "Plan three years ahead; act this morning.",                                                  zh: "策划三年；行动今晨。" },
    ],
    summary: {
      en: "Luck, the father insists, is not random — it is structured. The careful person places themselves where the doors are likely to open; the careless person stands in the middle of a corridor and complains the doors are closed. Engineer your luck through preparation, position, and patience.",
      zh: "父亲坚持：运气不是随机的，它有结构。细心之人把自己放到「门最有可能开启之处」；粗心之人站在走廊正中，抱怨门都关着。靠准备、靠位置、靠耐心，去把运气工程化。",
    },
    takeaway: { en: "Stand where the door is likely to open. Then wait, ready.",                         zh: "站到门最可能开的地方。然后，备好，等。" },
  },
  {
    num: 11, id: "letter-11", roomId: "room-strategy", date: "September 8, 1905",
    title: { en: "I must fight in business.",                     zh: "商业竞争，我必力争" },
    maxims: [
      { en: "Competition is not the enemy of decency; it is the test of it.",                            zh: "竞争不是体面的敌人；它是体面的考场。" },
      { en: "Fight hard. Fight fair. Fight to the end.",                                                  zh: "硬打、净打、打到结束。" },
      { en: "Mercy in the middle is cruelty at the end.",                                                 zh: "局中之仁慈，是局终之残忍。" },
      { en: "The market is a school; pay tuition by losing once or twice.",                              zh: "市场是学校；学费便是输上一两次。" },
    ],
    summary: {
      en: "The father does not apologize for competing. He treats it as the structural form of business: the thing that surfaces the best price, the best product, the best operator. To withdraw from competition out of distaste is to mistake squeamishness for ethics — and to leave the field to operators with less of either.",
      zh: "父亲不为「竞争」道歉。他把它视为商业的结构形式：那个让最好的价格、最好的产品、最好的经营者浮出之物。出于厌恶而退出竞争，是把「胃口娇贵」当作「伦理」——并把场子留给两样都更少的对手。",
    },
    takeaway: { en: "Fight clean; fight to the end. Half-fights are how empires lose to imitators.",      zh: "净打；打到底。半场之战，是帝国输给模仿者之途。" },
  },
  {
    num: 12, id: "letter-12", roomId: "room-strategy", date: "December 19, 1905",
    title: { en: "Turn insult into momentum.",                    zh: "化侮辱为动力，变蔑视为激励" },
    maxims: [
      { en: "Let no one's contempt be wasted; it is free fuel.",                                          zh: "莫让任何人的蔑视被浪费——那是免费的燃料。" },
      { en: "The best answer to scorn is a better year.",                                                 zh: "对轻蔑最好的回答，是更好的一年。" },
      { en: "Anger is energy; learn the meter.",                                                          zh: "愤怒是能量；学会读它的度量。" },
      { en: "Refuse the small revenge; take the large one.",                                              zh: "不取小复；取大复——做得比对方更好。" },
    ],
    summary: {
      en: "The father is candid: men of large ambition will be scorned, and not infrequently they will deserve a piece of it. The discipline is not to deny the wound but to convert it. Scorn unanswered eats the self; scorn answered by years of better work redirects to the only revenge that pays.",
      zh: "父亲坦白：志大者必被人轻；而其中有些轻视并非无据。修炼不是否认那道伤口，而是把它转化。无答之轻蔑会吃掉自己；用「数年的更好之工作」来回答它，则把那愤怒导向唯一支付得起回报的那场复仇。",
    },
    takeaway: { en: "The best revenge is a better year.",                                                 zh: "最好的复仇，是更好的一年。" },
  },
  {
    num: 13, id: "letter-13", roomId: "room-strategy", date: "March 11, 1906",
    title: { en: "Strength subdues rivals; value closes deals.",   zh: "用实力镇住对手，拿价值达成交易" },
    maxims: [
      { en: "Cheap talk is the most expensive talk.",                                                     zh: "便宜话，是最贵的话。" },
      { en: "Show the price by showing the worth.",                                                       zh: "以「值」显「价」。" },
      { en: "A demonstrated capability is the only persuasive sentence.",                                 zh: "被证实的能力，是唯一有说服力的句子。" },
      { en: "Negotiate from a position the room can see.",                                                 zh: "从「整间屋子都看得见」的位置上谈。" },
    ],
    summary: {
      en: "Negotiation is not a contest of cleverness but a transfer of legibility: the strong party is the one whose worth is plainly seen by the room. The father tells the son to spend less time on rhetorical victories and more time on what makes the rhetoric unnecessary — a track record the other side can audit.",
      zh: "谈判不是机巧的比赛，而是「可见性」的传递：强势的一方，是其价值「整间屋子都看得见」的那一方。父亲告诉儿子，少花时间于「词藻的胜利」，多花时间于「让那些词藻变得不必要」的事——一份对手可以审计的纪录。",
    },
    takeaway: { en: "Make the room see your worth. The price will negotiate itself.",                     zh: "让屋子看见你的价值。价格会自己谈下来。" },
  },
  {
    num: 14, id: "letter-14", roomId: "room-strategy", date: "June 23, 1906",
    title: { en: "A good partner is more precious than a good deal.", zh: "与人协作，商友至贵" },
    maxims: [
      { en: "A partner is the deal you make once but live with daily.",                                   zh: "伙伴是「一次性谈定，却日日同居」的那桩买卖。" },
      { en: "Compatibility of temper outranks brilliance.",                                               zh: "脾气合，胜过才情高。" },
      { en: "The strongest contract is mutual self-respect.",                                              zh: "最强的合同，是相互的自重。" },
      { en: "Choose slow; leave slower.",                                                                 zh: "选之要慢；离之更慢。" },
    ],
    summary: {
      en: "Most failed ventures, the father observes, did not fail in the market but at the table — between two people who should never have signed together. Choose partners more slowly than you choose deals. Leave them more slowly still. The compounding gain of one well-chosen partner exceeds the compounding gain of one well-chosen contract.",
      zh: "父亲观察到，多数夭折的事业并非败于市场，而是败于桌前——败于「本不该一同签字」的两个人之间。择伙伴之审慎，应胜于择买卖；离伙伴之审慎，应更胜一筹。一位选得对的伙伴所带来的复利，胜过一份签得对的合同所带来的复利。",
    },
    takeaway: { en: "Choose partners more slowly than you choose contracts.",                            zh: "择伙伴的审慎，应胜过择合同的审慎。" },
  },
  {
    num: 15, id: "letter-15", roomId: "room-strategy", date: "November 4, 1906",
    title: { en: "Guard the small; avoid the petty.",             zh: "防微杜渐，远离小人" },
    maxims: [
      { en: "Empires fall through the smallest holes.",                                                   zh: "帝国是从最小的洞里漏掉的。" },
      { en: "Time spent with petty men is time stolen from large work.",                                  zh: "与小人共度的时辰，是从大事里偷走的时辰。" },
      { en: "Vigilance is humility about what could go wrong.",                                            zh: "警惕，是对「可能出错」的谦卑。" },
      { en: "Distance is the cheapest insurance.",                                                         zh: "距离，是最便宜的保险。" },
    ],
    summary: {
      en: "Two warnings in one letter. The first: catch errors when they are small, because small errors compound. The second: the petty-minded — the gossip, the schemer, the man-of-grudges — will cost more than they ever pay. Distance is the cheapest form of insurance.",
      zh: "一封信里两条警告。其一：早抓小错——小错会复利。其二：小人——好嚼舌的、好谋算的、好记仇的——他们要走的，比他们曾付的多。距离，是最便宜的保险。",
    },
    takeaway: { en: "Patch small holes early. Keep distance from petty men.",                            zh: "小洞早补；与小人保持距离。" },
  },
  {
    num: 16, id: "letter-16", roomId: "room-strategy", date: "February 22, 1907",
    title: { en: "Let purpose lead.",                              zh: "目的做领导，人生会更好" },
    maxims: [
      { en: "Without a destination, every road is the wrong one.",                                        zh: "无目的地，则每条路都错。" },
      { en: "Purpose is not a feeling; it is a constraint.",                                              zh: "目的不是一种感觉；是一种约束。" },
      { en: "The clearest purpose makes the easiest 'no'.",                                              zh: "最清的目的，让最容易的「不」。" },
      { en: "Write it down; revisit it yearly.",                                                          zh: "把它写下；每年重读。" },
    ],
    summary: {
      en: "The most useful sentence a man owns is a clear statement of what he is trying to do. Without it, energy disperses and decisions become exhausting. With it, hundreds of small 'no's become trivial. The father presses the son to write the purpose down and revisit it — once a year is enough.",
      zh: "一个人所拥有的最有用的一句话，是一句关于「自己究竟想做什么」的清晰陈述。没有它，能量四散，决定变得令人疲惫。有了它，数百次细小的「不」便变得轻松。父亲催促儿子把目的写下来，并每年回看——一年一次便够。",
    },
    takeaway: { en: "Write your purpose down. It is what makes 'no' easy.",                              zh: "把目的写下来。它让「不」变得轻松。" },
  },

  // ───────────── ROOM III — The Cultivation (letters 17–23) ─────────────
  {
    num: 17, id: "letter-17", roomId: "room-cultivation", date: "April 1, 1907",
    title: { en: "Impulse destroys; patience is steel.",          zh: "冲动毁己，忍耐则刚" },
    maxims: [
      { en: "The reply you wrote in anger is the reply that pays for itself for years.",                 zh: "怒中所写的回信，是要替你付上数年代价的那封。" },
      { en: "Wait a night before any sentence you will not be able to retrieve.",                        zh: "在任何无法追回的句子之前，先过一夜。" },
      { en: "Patience is not passivity; it is timed force.",                                              zh: "耐心不是被动；是「定时的力量」。" },
      { en: "The strongest man in the room is often the slowest to speak.",                              zh: "屋中最强者，往往是最慢开口者。" },
    ],
    summary: {
      en: "Every angry reply is a tax. Every reactive decision is a draft on the patience that future-you was going to need. The father advises an old discipline: never send a hard letter the same day you write it. The note that survives the night is rarely the note you mailed.",
      zh: "每一封怒答，都是一道税。每一个反应式的决定，都是在「将来的自己原本所需的耐心」上预支。父亲建议一项老规矩：写好的硬信，永不在当日寄出。能熬过那一夜的稿，常常已经不是你原想寄出的那份。",
    },
    takeaway: { en: "Sleep on every angry letter. The next morning will edit it.",                       zh: "每一封怒信，先睡一觉。明日早晨会替你改它。" },
  },
  {
    num: 18, id: "letter-18", roomId: "room-cultivation", date: "August 30, 1907",
    title: { en: "Belief is gold; success and failure are the furnace.", zh: "信念是金，成败是炉" },
    maxims: [
      { en: "Belief is not certainty; it is the willingness to act in advance of proof.",                zh: "信念不是确定；是「在被证明之前先行动」的意愿。" },
      { en: "Failure does not refute belief; only abandonment does.",                                    zh: "失败不能反驳信念；只有「放弃」才能。" },
      { en: "What you believe trains what you notice.",                                                   zh: "你所信，训练你所见。" },
      { en: "Find the belief you would defend if everyone disagreed.",                                    zh: "找到那一条「即便人人不同意，你仍会捍卫」的信念。" },
    ],
    summary: {
      en: "The fires of success and failure are not opposites; they are the two halves of the same furnace. Belief is what is refined inside both. The man who only succeeds becomes brittle; the man who only fails becomes bitter; the man who survives both becomes alloyed.",
      zh: "成功与失败之火并不对立；它们是同一座炉的两半。在两边被提纯的，是信念。只赢的人会脆；只输的人会苦；两者皆经者，方成合金。",
    },
    takeaway: { en: "Success and failure are the same furnace. Stay in it long enough to be tempered.",  zh: "成功与失败是同一炉。在炉里待得够久，方得淬炼。" },
  },
  {
    num: 19, id: "letter-19", roomId: "room-cultivation", date: "November 12, 1907",
    title: { en: "Act with full effort. Think for the best path.", zh: "行事需尽心，多思寻佳途" },
    maxims: [
      { en: "Half effort is the most expensive effort.",                                                  zh: "半力之劳，最为昂贵。" },
      { en: "Thinking is doing — done correctly.",                                                        zh: "思考是行动——正确地完成的那种。" },
      { en: "The shortest path is found by sitting with the long one for a while.",                       zh: "最短的路，是先与长的路同坐片刻才被找出的。" },
      { en: "Do not respect a problem by hurrying past it.",                                              zh: "莫以「赶紧绕过」来尊重一个问题。" },
    ],
    summary: {
      en: "Thoroughness is not slowness. It is the willingness to keep looking after the first plausible answer has appeared. The first plausible answer is almost never the best one; the father's discipline is to spend one more hour with each important problem after one is already 'done.'",
      zh: "彻底不是慢。它是「在第一个像样的答案出现之后，仍肯继续看」的意愿。第一个像样的答案，几乎从来不是最好的那个；父亲的规矩是：每个重要问题，在「自以为做完」之后，再多坐一小时。",
    },
    takeaway: { en: "One more hour after 'done.' That is where the right answer lives.",                  zh: "「做完」之后再坐一小时——正确答案常住那里。" },
  },
  {
    num: 20, id: "letter-20", roomId: "room-cultivation", date: "January 25, 1908",
    title: { en: "Strategic thinking; master the whole.",          zh: "策略思考，大局全掌" },
    maxims: [
      { en: "Tactics without strategy is busyness.",                                                       zh: "无策之术，是瞎忙。" },
      { en: "The map is harder to draw than the road is to walk.",                                        zh: "画地图比走路更难。" },
      { en: "A morning of strategy saves a year of tactics.",                                              zh: "一个早晨的策略，省下一年的战术。" },
      { en: "Always ask: 'whose game is this, really?'",                                                  zh: "常问：「这究竟是谁的局？」" },
    ],
    summary: {
      en: "The father asks his son to spend, every quarter, at least one morning doing nothing but redrawing the map. Tactical busyness is the easiest way to feel productive while losing the war. The map asks an uncomfortable question — whose game is this, really? — that the day-to-day will never ask.",
      zh: "父亲请儿子每季度至少花一个早晨什么也不做，只重新画地图。战术性的瞎忙，是「自以为高效却输掉整场战争」最容易的方式。地图问的是一个令日常永远不肯问的问题——「这究竟是谁的局？」",
    },
    takeaway: { en: "One morning a quarter, redraw the map.",                                            zh: "每季度一个早晨，重画地图。" },
  },
  {
    num: 21, id: "letter-21", roomId: "room-cultivation", date: "April 18, 1908",
    title: { en: "An ant under the dyke.",                         zh: "借口于成功，蝼蚁于大堤" },
    maxims: [
      { en: "An excuse is the smallest tax the soul pays itself.",                                        zh: "借口，是灵魂向自己征收的最小一税。" },
      { en: "A great dyke fails through small holes.",                                                    zh: "千里之堤，溃于蚁穴。" },
      { en: "The reason you didn't is almost always the work you didn't want to do.",                     zh: "你没做的「理由」，几乎总是「你不想做的那份活儿」。" },
      { en: "Refuse one excuse this week.",                                                                zh: "本周拒一条借口。" },
    ],
    summary: {
      en: "Excuses do not feel like much when they are made — that is the whole problem. A small excuse is the ant under the dyke. The father is grim here: he believes the habit of excusing oneself is the single most reliable predictor of a small life, more reliable than poverty, more reliable than misfortune.",
      zh: "借口被说出时本就不像是「什么大事」——问题正在这里。一句小借口，便是堤下的一只蚁。父亲此处冷峻：他相信「替自己开脱」的习惯，是「小日子」最可靠的预测因子——比贫穷更可靠，比厄运更可靠。",
    },
    takeaway: { en: "The reason you didn't was almost always the work you didn't want to do.",            zh: "你没做的「理由」，几乎总是你不想做的那份活儿。" },
  },
  {
    num: 22, id: "letter-22", roomId: "room-cultivation", date: "July 7, 1908",
    title: { en: "Greatness is not innate; people are precious because of values.", zh: "伟人非特异，人因价值珍" },
    maxims: [
      { en: "No one is born great. Many are born stubborn — that is enough.",                             zh: "无人生而伟大；许多人生而执拗——这便够了。" },
      { en: "Worth is what you do after the door closes on you.",                                          zh: "价值是「门在你身后关上之后」你之所为。" },
      { en: "Title is rented; values are owned.",                                                          zh: "头衔是租来的；价值是自有的。" },
      { en: "Build the habits worthy of the person you intend to be.",                                    zh: "为「你打算成为的那个人」建立配得上他的习惯。" },
    ],
    summary: {
      en: "Greatness is not a gift; it is the residue of long, often unwitnessed labor on the part of a stubborn person. The values a man holds — and the daily habits those values produce — are the only thing he actually owns. Everything else is rented.",
      zh: "伟大不是赠礼；它是「执拗之人长年、常常无人见证的劳作」所留下的残余。一个人所秉持的价值——以及那些价值所产出的日常习惯——是他真正自有的全部；其余皆是租来的。",
    },
    takeaway: { en: "Title is rented. Values are owned. Build the habits accordingly.",                  zh: "头衔租来，价值自有。习惯，照此而立。" },
  },
  {
    num: 23, id: "letter-23", roomId: "room-cultivation", date: "October 14, 1908",
    title: { en: "Among the millions of poor, am I to follow them?", zh: "穷人千千万，我岂殊途归" },
    maxims: [
      { en: "Poverty is real; resignation to it is voluntary.",                                            zh: "贫穷是真的；甘于贫穷却是自愿的。" },
      { en: "The first refusal is the refusal to be ordinary.",                                            zh: "第一次拒绝，是拒绝平庸。" },
      { en: "Comfort and ambition rarely share a room for long.",                                          zh: "舒适与抱负，难久共处一室。" },
      { en: "Choose, with both eyes open, which one you want to live with.",                              zh: "睁眼选择，你愿与之同住的，是哪一位。" },
    ],
    summary: {
      en: "The father is unsentimental: many of the poor are poor because of forces they did not choose, and many of the poor remain poor because of decisions they did choose. The son should not romanticize either side. The first decision required of him is the refusal — clear-eyed, unaggressive, decisive — to be ordinary.",
      zh: "父亲毫不感伤：许多穷人之穷，因为他们未曾选择的外力；许多穷人之久穷，因为他们确曾选择的内决。儿子既不该把哪一面浪漫化。他被要求做的第一个决定，是一种拒绝——清醒、不咄咄、果断——拒绝平庸。",
    },
    takeaway: { en: "Refuse to be ordinary — clear-eyed, not loud.",                                     zh: "拒绝平庸——清醒地，而非张扬地。" },
  },

  // ───────────── ROOM IV — The Way of Wealth (letters 24–31) ─────────────
  {
    num: 24, id: "letter-24", roomId: "room-wealth", date: "December 30, 1908",
    title: { en: "Diligence brings results; more work brings wealth.", zh: "勤奋出成效，多劳财自来" },
    maxims: [
      { en: "Wealth is interest paid on diligence.",                                                       zh: "财富是「勤奋」所收的利息。" },
      { en: "Showing up is the rarest skill.",                                                              zh: "「准时到场」是最稀缺的技能。" },
      { en: "Most opportunity disappears into evenings.",                                                  zh: "多数机会消失于晚上。" },
      { en: "The person who works one more hour, year after year, becomes someone else.",                 zh: "年复一年多做一小时之人，会变成另一个人。" },
    ],
    summary: {
      en: "Most of the visible success in any business has a less visible foundation — a number of hours, repeated over years, that the unsuccessful do not put in. The father does not exalt overwork; he insists that 'one more hour' done consistently is the single most reliable form of compounding available to a human being.",
      zh: "任何行业里可见的成就，背后都有一份不那么可见的底——年复一年、不为不成者所付出的若干小时。父亲不歌颂过劳；他坚持：年年坚持「多做一小时」，是一个人所能用上的最可靠的复利。",
    },
    takeaway: { en: "One more hour, repeated for ten years, becomes a different person.",                zh: "多一小时，十年复利，便是另一个人。" },
  },
  {
    num: 25, id: "letter-25", roomId: "room-wealth", date: "March 9, 1909",
    title: { en: "Wealth is a duty; benefiting humanity is the mission.", zh: "创造财富是责任，造福人类是使命" },
    maxims: [
      { en: "To create wealth is, in a deep sense, to be useful at scale.",                              zh: "创造财富，深处看，就是「以规模为单位地有用」。" },
      { en: "Money is one form of value. There are others.",                                              zh: "钱是「值」的一种形式。还有别的。" },
      { en: "Give back during life, with judgment, not at the end without it.",                          zh: "在生前、带着判断地回馈；勿于终时、无判断地撒手。" },
      { en: "Philanthropy is harder than business.",                                                      zh: "慈善之难，胜于经商。" },
    ],
    summary: {
      en: "The most surprising letter in the book. The father does not treat wealth as the goal; he treats it as a duty — to create it (because creation of value at scale is one of the few things most people will never do) and to give it back (with judgment, in life, not at the end). Philanthropy, the father warns, is harder than business: anyone can write a check, almost no one can write a useful one.",
      zh: "全书最出人意料的一封。父亲不把财富当目标；他把它当作一项责任——去创造它（因为「以规模为单位地创造价值」是多数人一生都不会做的事），并去回馈它（带着判断、在生前回馈，而非在终末时撒手）。慈善之难，父亲警告，比经商更甚：写支票任谁都能，写出有用的支票却几无可者。",
    },
    takeaway: { en: "Wealth is a duty to create and a duty to return — in life, with judgment.",          zh: "财富，是创造之责，亦是回馈之责——在生前，带着判断。" },
  },
  {
    num: 26, id: "letter-26", roomId: "room-wealth", date: "June 17, 1909",
    title: { en: "At the end of night, a new dawn.",               zh: "夜幕尾声，新日凌晨" },
    maxims: [
      { en: "Crises end. Habits remain.",                                                                  zh: "危机会过；习惯会留。" },
      { en: "The dawn finds the man who walked through the night.",                                        zh: "黎明，找到那位走过夜色之人。" },
      { en: "Don't trade the long fortune for the short calm.",                                            zh: "勿以「眼前的安宁」换「长远的丰盛」。" },
      { en: "Recovery is built in the dark.",                                                              zh: "复元，是在黑里造好的。" },
    ],
    summary: {
      en: "Every market enters night. The father's counsel to his son in panic is simple, almost dull: keep doing the thing the daylight version of you committed to. The dark is when most people sell — that is what makes the dawn the property of the few who didn't.",
      zh: "每一场市场都会入夜。父亲对惊慌中的儿子的劝告简单到近乎乏味：继续做「白日里的你」曾承诺去做的事。多数人是在黑里卖掉的——这便是为什么黎明，会成为「那少数没有卖掉之人」的财产。",
    },
    takeaway: { en: "The dawn belongs to whoever didn't sell in the dark.",                              zh: "黎明属于那位在黑里没卖掉的人。" },
  },
  {
    num: 27, id: "letter-27", roomId: "room-wealth", date: "September 28, 1909",
    title: { en: "Persistence makes victory visible.",             zh: "坚持不懈，胜利可见" },
    maxims: [
      { en: "Most quitting happens just before the breakthrough.",                                          zh: "多数放弃发生在突破之前。" },
      { en: "Persistence is the form courage takes on a Tuesday.",                                          zh: "坚持，是「胆识」在周二所披的衣。" },
      { en: "Don't confuse 'I'm tired' with 'this is wrong.'",                                              zh: "莫把「我累了」误作「这事错了」。" },
      { en: "Set a number of attempts, not a number of feelings.",                                          zh: "设「尝试的次数」，勿设「感觉的次数」。" },
    ],
    summary: {
      en: "Persistence is rarely heroic in the moment. It is what shows up on Tuesday morning after a year of Tuesdays. The father warns his son against the most common confusion: mistaking exhaustion for wrongness. Tiredness is not evidence; it is weather.",
      zh: "在当下，坚持很少是壮举的样子。它是「一年里的众多周二」之后又一个周二早晨所到场之物。父亲告诫儿子，要警惕最常见的混淆：把疲惫当成「错了」。疲惫不是证据；是天气。",
    },
    takeaway: { en: "Tiredness is weather, not evidence. Show up on Tuesday.",                            zh: "疲惫是天气，不是证据。周二，到场。" },
  },
  {
    num: 28, id: "letter-28", roomId: "room-wealth", date: "January 14, 1910",
    title: { en: "Excuses and blame cause endless harm.",          zh: "推诿责难，贻害无穷" },
    maxims: [
      { en: "Blame is a borrowed cup; it always comes back fuller.",                                      zh: "怨怼是借来的杯；总是更满地回来。" },
      { en: "Owning a mistake is cheaper than denying it.",                                                 zh: "认错，比否认便宜。" },
      { en: "Responsibility is the only durable form of agency.",                                          zh: "「负责」是唯一耐久的能动性形式。" },
      { en: "An organization is what it blames.",                                                           zh: "一个组织，就是它怪罪之物。" },
    ],
    summary: {
      en: "Blame, the father warns, is the most reliable indicator of weakness — both in the individual and in the organization. Look at what a company blames its failures on, and you learn precisely the shape of the next failure. The healthiest discipline, in any room, is the willingness to say 'mine.'",
      zh: "父亲警告：怨怼是「弱」的最可靠指标——对个人，对组织，都是。看一家公司把自己的失败归咎于何处，你便恰好看到了它下一次失败的形状。任何屋子里最健康的修炼，是说一声「这是我的」的意愿。",
    },
    takeaway: { en: "An organization is what it blames. So is a person.",                                zh: "一个组织，就是它怪罪之物；一个人，亦然。" },
  },
  {
    num: 29, id: "letter-29", roomId: "room-wealth", date: "April 21, 1910",
    title: { en: "Don't hope for free food.",                      zh: "莫望免费食，莫祈天赐衣" },
    maxims: [
      { en: "Free is the most expensive word in any language.",                                            zh: "「免费」，是任何语言里最贵的一个词。" },
      { en: "Every gift carries a freight.",                                                                zh: "每一份赠礼，都附运费。" },
      { en: "Earn the seat you sit in.",                                                                    zh: "你所坐之位，要靠自己挣得。" },
      { en: "Dependency disguised as kindness ends in resentment.",                                         zh: "「以善意为伪装的依赖」，终以怨怼收场。" },
    ],
    summary: {
      en: "The father is unsentimental: there is no free lunch, no gift without freight, no kindness without long-term cost on both sides. He is not arguing against generosity — he is arguing against accepting it on terms that make you smaller. Earn the seat you sit in.",
      zh: "父亲毫不感伤：无白食、无无运费之赠礼、无两边都不付长期成本的善意。他不反对慷慨——他反对的，是「以让自己变小的方式接受它」。你所坐的那把椅子，要自己挣来。",
    },
    takeaway: { en: "Earn the seat. Free is the most expensive word in any language.",                   zh: "挣得你的座。「免费」是任何语言里最贵的词。" },
  },
  {
    num: 30, id: "letter-30", roomId: "room-wealth", date: "August 5, 1910",
    title: { en: "Each suited to a use, each at full capacity.",   zh: "各为所用，各尽其才" },
    maxims: [
      { en: "Don't drown a fish on a horse, or run a tiger on a bridle.",                                 zh: "莫令鱼陆行，亦莫令虎执缰。" },
      { en: "The match between person and post is the first managerial act.",                            zh: "人岗相配，是管理的第一动作。" },
      { en: "Misplacement is misery for both sides.",                                                       zh: "错位之苦，两边都受。" },
      { en: "Promote slowly; reassign quickly.",                                                            zh: "升迁要慢；调岗要快。" },
    ],
    summary: {
      en: "The father pivots to management. The first responsibility of someone running anything is not motivation, not strategy, not even capital: it is placement. Most of what looks like underperformance is misplacement. Move people sideways before you move them up — and certainly before you move them out.",
      zh: "父亲转向管理。运作任何事之人的第一份责任，不是激励、不是策略、甚至不是资本：是「安置」。看似是「能力不济」之事，多半是「位置不对」。先横向调，再向上提；尤其要赶在「让他离开」之前。",
    },
    takeaway: { en: "Most underperformance is misplacement. Move sideways before up — or out.",          zh: "看似「不胜任」之事，多半是「位置不对」。先横向调，再上调或离场。" },
  },
  {
    num: 31, id: "letter-31", roomId: "room-wealth", date: "November 19, 1910",
    title: { en: "Money serves me; money has value.",              zh: "钱为我用，钱有所值" },
    maxims: [
      { en: "Money is a servant; treat servants well, but do not obey them.",                            zh: "钱是仆人；待仆人厚，但不可受仆人之命。" },
      { en: "Hoarded money rusts; deployed money compounds.",                                            zh: "囤积之金会锈；动用之金会复利。" },
      { en: "Spend on what builds capacity; refuse what only shows it.",                                  zh: "用以「建能力」之物当花；用以「显能力」之物当拒。" },
      { en: "Your purse is the most honest mirror you own.",                                              zh: "你的钱袋，是你拥有的最诚实的一面镜子。" },
    ],
    summary: {
      en: "Money is a tool, not an identity. The father warns his son against the two opposite mistakes — the miser who hoards it until it rusts, and the spendthrift who burns it to be seen burning it. The healthiest relation: spend on what builds capacity, refuse what only displays it, and never let money give you the orders.",
      zh: "钱是工具，不是身份。父亲告诫儿子，要避免两端的错——「守财奴囤积到生锈」与「挥金者烧给人看」。最健康的关系是：花在「建立能力」之物上、拒绝「只为显示能力」之物，并永不让钱反过来给你下命令。",
    },
    takeaway: { en: "Spend to build capacity. Refuse to display it. Never let money give the orders.",   zh: "花，要建立能力；拒，要避免炫耀；永不让钱反客为主。" },
  },

  // ───────────── ROOM V — Standing in the World (letters 32–38) ─────────────
  {
    num: 32, id: "letter-32", roomId: "room-world", date: "February 28, 1911",
    title: { en: "Feed the spirit; raise a noble soul.",           zh: "补精神食粮，育高尚灵魂" },
    maxims: [
      { en: "A soul, like a body, requires daily feeding.",                                              zh: "灵魂如身，需日日喂养。" },
      { en: "Read what is older than you, slower than you, deeper than you.",                            zh: "读比你古老的、比你慢的、比你深的。" },
      { en: "Time in silence is not lost time.",                                                          zh: "于寂静中度过的时间，并非失去的时间。" },
      { en: "Beauty is not a luxury; it is a fuel.",                                                      zh: "美不是奢侈；是燃料。" },
    ],
    summary: {
      en: "A long working life without spiritual nutrition produces a successful, hollow person. The father urges his son to feed the soul daily — old books, slow walks, silence, beauty. He is not romantic about it; he frames it as maintenance.",
      zh: "一段长长的工作生涯若无精神之养，所产出的，是一位成功而空心的人。父亲催促儿子日日喂养灵魂——古书、慢步、寂静、美。他对此并不浪漫；他把它框为「维护」。",
    },
    takeaway: { en: "Feed the soul daily. It is maintenance, not luxury.",                                zh: "日日喂养灵魂。是维护，不是奢侈。" },
  },
  {
    num: 33, id: "letter-33", roomId: "room-world", date: "May 8, 1911",
    title: { en: "Without greed you don't get rich; profit is fundamental.", zh: "不贪不发，利益是本" },
    maxims: [
      { en: "Some appetite for gain is required, or no enterprise begins.",                              zh: "若无对「赢」的些许胃口，则无事业之始。" },
      { en: "Greed without judgment is the destroyer; the appetite needs a rein.",                        zh: "无判断的贪是毁灭者；那胃口须有缰。" },
      { en: "A company that does not earn cannot pay anyone.",                                            zh: "不挣钱的公司，付不起任何人的薪。" },
      { en: "Profit is the structure that keeps generosity sustainable.",                                  zh: "利润，是让「慷慨」得以持续之结构。" },
    ],
    summary: {
      en: "An honest book by an honest businessman would say this aloud, and the father does. A taste for gain is part of the engine; without it, nothing gets built. The discipline is not to suppress that appetite but to bridle it — and to understand, clearly, that profit is the structure that lets a company keep paying anyone at all, including the people it employs.",
      zh: "一本由诚实商人写的诚实之书会大声说出这一句，父亲说了。对「赢」的胃口，是发动机的一部分；没有它，什么都不会被建起。修炼不是压抑这胃口，而是给它套上缰——并清晰地理解：利润，是让一家公司能够继续给任何人发薪的结构——包括那些它所雇用的人。",
    },
    takeaway: { en: "Bridle the appetite; do not deny it. Profit is the structure that lets you keep paying anyone.", zh: "勒缰胃口，勿假装无此胃口。利润，是让你能继续给任何人发薪的结构。" },
  },
  {
    num: 34, id: "letter-34", roomId: "room-world", date: "August 12, 1911",
    title: { en: "Kindness without judgment can end in harm.",     zh: "善心未必得好报，恻隐终将陷地狱" },
    maxims: [
      { en: "Pity that disables is worse than the indifference that left them alone.",                  zh: "「让人失能的怜悯」，比「放任不管的冷漠」更糟。" },
      { en: "Help that does not respect the dignity of the helped is not help.",                          zh: "「不敬被助者之尊严」的帮助，不是帮助。" },
      { en: "Sometimes the kindest 'yes' is a careful 'no.'",                                            zh: "有时，最仁慈的「是」，是一记仔细的「不」。" },
      { en: "Charity without judgment is the noisiest form of self-love.",                               zh: "无判断的慈善，是「自爱」最响亮的形式。" },
    ],
    summary: {
      en: "Among the hardest letters in the book. The father warns that compassion without judgment is a form of harm — to the recipient, who is robbed of the chance to act on their own behalf, and to the giver, who slowly purchases moral credit at the cost of the other person's growth. A careful 'no' can be the kindest sentence in the room.",
      zh: "全书中最难读的一封之一。父亲警告：没有判断的恻隐，是一种伤害——对被助者，他被剥夺了「为自己行动」的机会；对施助者，他在以对方的成长为代价、缓慢地为自己购置道德信用。一句仔细的「不」，有时是屋里最仁慈的句子。",
    },
    takeaway: { en: "A careful 'no' can be the kindest sentence in the room.",                            zh: "一记仔细的「不」，有时是屋中最仁慈的一句。" },
  },
  {
    num: 35, id: "letter-35", roomId: "room-world", date: "November 27, 1911",
    title: { en: "Employer and employee are boat and water.",      zh: "雇主员工舟水情，载舟覆舟看人心" },
    maxims: [
      { en: "Water carries the boat — and overturns it.",                                                  zh: "水能载舟，亦能覆舟。" },
      { en: "Respect your people; you cannot replace them as cheaply as you think.",                       zh: "敬你的员工；换他们的代价，比你想象的高。" },
      { en: "A culture is what is rewarded — never what is announced.",                                    zh: "文化，是「被奖励之物」——绝非「被宣告之物」。" },
      { en: "Pay people in full; do not let the company live off their patience.",                          zh: "付薪要足；勿让公司靠员工的耐心维系。" },
    ],
    summary: {
      en: "The relationship between employer and employee is not transactional; it is hydraulic. Water carries the boat. Water can also overturn it. The father warns his son against the cheapest of all forms of leadership: assuming that loyalty is owed because pay is paid. The culture of an organization is precisely what it rewards, never what it announces.",
      zh: "雇主与员工的关系不是交易性的，是水文性的。水载舟，水亦覆舟。父亲告诫儿子，要警惕最廉价的一种领导——以为「付了薪便欠你忠诚」。一个组织的文化，恰好是它所奖励之物，绝非它所宣告之物。",
    },
    takeaway: { en: "A culture is what it rewards. Pay attention to what your company actually pays for.", zh: "文化，是它所奖励的那些。请留意，你公司「真正掏钱所买之物」。" },
  },
  {
    num: 36, id: "letter-36", roomId: "room-world", date: "March 4, 1912",
    title: { en: "Your body is the base; you are the capital.",    zh: "身是创业基，资本是自己" },
    maxims: [
      { en: "Health is the only capital that earns interest by being used.",                              zh: "健康是唯一一种「越用越生利息」的资本。" },
      { en: "Sleep is a business expense, deductible nowhere but worth it everywhere.",                    zh: "睡眠是一项商业支出——不可抵税，处处值得。" },
      { en: "Walk; the best thinking happens upright.",                                                    zh: "走路；最好的思考是直立着发生的。" },
      { en: "The greatest insurance policy you will ever buy is your own body.",                          zh: "你将买到的最大保单，是你自己的身体。" },
    ],
    summary: {
      en: "The body is not separate from the business; it is the base of the business. The father is matter-of-fact: sleep is a business expense; daily walking is a strategic asset; the year you ignore your body is the year your decisions begin to drift. There is no useful career separate from the legs that carry it.",
      zh: "身体不与事业分离；它是事业的底座。父亲就事论事：睡眠是一项商业支出；日日散步是一项策略性资产；你忽视身体的那一年，便是你「决定开始漂移」的那一年。再无与「承载它的两条腿」无关的有用职业生涯。",
    },
    takeaway: { en: "Sleep is a business expense. Walking is a strategy.",                                zh: "睡眠是商业支出。散步是策略。" },
  },
  {
    num: 37, id: "letter-37", roomId: "room-world", date: "July 9, 1912",
    title: { en: "Ambition overflowing; strive to be first in everything.", zh: "雄心满腔溢，事事争第一" },
    maxims: [
      { en: "Aim higher than reasonable; settle no lower than necessary.",                                zh: "瞄准比合理更高；妥协不低于必须。" },
      { en: "Mediocrity is the lifelong tax on missing ambition.",                                         zh: "平庸，是「错过抱负」一生所付之税。" },
      { en: "Be first in something — anything — so you remember what it feels like.",                     zh: "在某事——任何事——上做到第一；以让你记住「那是何种感觉」。" },
      { en: "Refuse the comfort of 'good enough.'",                                                        zh: "拒「够好」之安。" },
    ],
    summary: {
      en: "The father does not believe ambition is a vice. He believes the surrender of ambition is the most reliable producer of small lives. Aim higher than reasonable; the cost of aiming low is paid annually, for decades, in the form of a slightly hollow Tuesday. Be first in something — almost anything — so the body can remember.",
      zh: "父亲不信抱负是恶。他信：「放弃抱负」，是「小日子」最可靠的产出工厂。瞄准比合理更高；瞄得太低的代价，将以「略略空心的周二」之形式，逐年偿付，长达数十年。在某事——几乎任何事——上做到第一，好让身体记住那是怎样的感觉。",
    },
    takeaway: { en: "Be first in something — so the body remembers what first feels like.",              zh: "在某事上做到第一——好让身体记住「第一」是什么感觉。" },
  },
  {
    num: 38, id: "letter-38", roomId: "room-world", date: "December 25, 1912",
    title: { en: "Enter the tiger's den. That is where the cubs live.", zh: "不入虎穴，焉得虎子" },
    maxims: [
      { en: "The frightening room is exactly where the prize lives.",                                     zh: "你害怕的那个房间，正是奖品所在。" },
      { en: "Courage is the precondition for almost everything worth having.",                            zh: "胆识，是几乎每一件值得拥有之物的前置条件。" },
      { en: "Fear is information, not instruction.",                                                       zh: "恐惧是信息，不是指令。" },
      { en: "Walk in. Walk in again tomorrow.",                                                            zh: "走进去。明天再走进去一次。" },
    ],
    summary: {
      en: "The book closes where it began — with a father refusing to let his son off the hook. The whole library of advice contained in the thirty-seven letters before this one comes down to a single posture: walk into the room you are afraid of. Almost everything in life that is worth having lives behind that door. Walk in. Walk in tomorrow again.",
      zh: "全书在它开始的地方收尾——一位父亲拒绝放过自己的儿子。前面三十七封信所容纳的整部劝告全书，最终汇为一种单一的姿态：走进你害怕的那个房间。生活中几乎所有值得拥有之物，都住在那扇门之后。走进去。明天，再走进去。",
    },
    takeaway: { en: "The room you fear is where the prize lives. Walk in. Tomorrow, walk in again.",     zh: "你害怕的那个房间，正是奖品所在。走进去。明天，再走进去。" },
  },
];

/* ============================================================
   AFTERWORD
   ============================================================ */
export const AFTERWORD = {
  id: "afterword",
  num: "∞",
  title: { en: "After the Letters",  zh: "信之后" },
  sub:   { en: "What survives — and what one does on Monday",  zh: "什么留下——以及周一该做什么" },
  body: {
    en: "Most books of advice are a little embarrassed about being advice; this one is not. It tells you to suffer on purpose, to fight in business, to refuse to be ordinary, to spend on what builds capacity, to feed the soul, to walk into the room you are afraid of. None of that is original. All of it is hard. The reason a Chinese reading public has carried this collection across three generations is not that the letters are authentic — they are not. It is that, dressed in a father's voice, the doctrine survives the embarrassment that adult advice usually does not survive. Take what is yours. Leave the rest. And on Monday, walk in.",
    zh: "多数劝告之书，对「自己是劝告之书」这件事有几分难为情；本书没有。它告诉你要有意地吃苦、要在商业里打、要拒绝平庸、要花钱在「建立能力」上、要喂养灵魂、要走进你害怕的房间。这些都不原创。这些都很难。中文世界三代读者抱着这本合集跨越时间，不是因为信件是真的——它们不是。而是因为，披上父亲口吻之后，这套教义熬过了「成人之劝告」通常熬不过的尴尬。取属于你的；其余的留下。周一，走进去。",
  },
};

/* ============================================================
   SECTION 1 — LETTER TIMELINE
   (LetterTimeline)  — 38 letters along their printed dates
   ============================================================ */
// Dates are derived from each Letter.date so no extra structure needed —
// the LetterTimeline component reads LETTERS directly.

/* ============================================================
   SECTION 2 — AT-A-GLANCE TEN MAXIMS
   (CoreMaxims — 10 standout one-liners with attribution)
   ============================================================ */
export type Maxim = { en: string; zh: string; from: Bi };
export const CORE_MAXIMS: Maxim[] = [
  { en: "Those who never knew misfortune are the truly unfortunate.",                            zh: "那些没有过不幸经历的人才是更不幸的人。",                            from: { en: "Letter 1",  zh: "第一封" } },
  { en: "The size of a person's thinking is directly proportional to the size of their achievement.", zh: "一个人思想的大小和他成就的大小是成正比例的。",                  from: { en: "Letter 2",  zh: "第二封" } },
  { en: "Destiny's direction depends on a person's actions, not their birth.",                   zh: "命运的方向取决于一个人的行动，而不取决于一个人的出身。",            from: { en: "Letter 3",  zh: "第三封" } },
  { en: "Two people stand in the same morning; only one of them is in heaven.",                  zh: "同一个早晨里站着两个人；只有其中一个在天堂。",                      from: { en: "Letter 4",  zh: "第四封" } },
  { en: "Luck is the residue of design.",                                                        zh: "运气，是设计所留下的残渣。",                                        from: { en: "Letter 10", zh: "第十封" } },
  { en: "The best revenge is a better year.",                                                    zh: "最好的复仇，是更好的一年。",                                        from: { en: "Letter 12", zh: "第十二封" } },
  { en: "An excuse is the smallest tax the soul pays itself.",                                   zh: "借口，是灵魂向自己征收的最小一税。",                                from: { en: "Letter 21", zh: "第二十一封" } },
  { en: "Wealth is interest paid on diligence.",                                                  zh: "财富是「勤奋」所收的利息。",                                          from: { en: "Letter 24", zh: "第二十四封" } },
  { en: "A culture is what is rewarded — never what is announced.",                              zh: "文化，是「被奖励之物」——绝非「被宣告之物」。",                      from: { en: "Letter 35", zh: "第三十五封" } },
  { en: "The frightening room is exactly where the prize lives.",                                zh: "你害怕的那个房间，正是奖品所在。",                                  from: { en: "Letter 38", zh: "第三十八封" } },
];

/* ============================================================
   SECTION 3 — WEALTH-DUTY TRIAD
   (WealthDutyTriad)
   ============================================================ */
export type DutyNode = { key: string; name: Bi; gloss: Bi; letters: number[]; accent: string };
export const WEALTH_DUTIES: DutyNode[] = [
  { key: "create",   name: { en: "Create",   zh: "创造" },  gloss: { en: "Build something valuable at scale, with diligent hands and a clear head.", zh: "以勤手与清醒之心，把有价值之物造到规模。" },          letters: [2, 3, 24, 33, 36, 37], accent: "#d4af55" },
  { key: "preserve", name: { en: "Preserve", zh: "守持" },  gloss: { en: "Steward what you have built — do not let the work be ruined by impulse, ego, or excess.", zh: "守持所建之物——不让冲动、虚荣、过度把活计毁了。" }, letters: [5, 8, 17, 26, 31],     accent: "#2eb88c" },
  { key: "return",   name: { en: "Return",   zh: "回馈" },  gloss: { en: "Give back during life, with judgment — not at the end without it.", zh: "在生前、带着判断地回馈——不在终末时、无判断地撒手。" },              letters: [25, 32, 34, 35],         accent: "#8a5bb3" },
];

/* ============================================================
   SECTION 4 — DILEMMA COMPASS — 8 common situations a young
   reader brings to the letters, pointing to relevant letters
   (DilemmaCompass)
   ============================================================ */
export type Dilemma = { key: string; situation: Bi; relevant: number[]; accent: string };
export const DILEMMAS: Dilemma[] = [
  { key: "starting-poor",   situation: { en: "I started with nothing and feel behind.",       zh: "我一无所有地起步，觉得已经晚了。" },                relevant: [3, 23, 24, 36],         accent: "#d4af55" },
  { key: "stuck-deciding",  situation: { en: "I have been thinking about this decision for weeks.", zh: "我已为此事犹豫数周。" },                       relevant: [5, 7, 10, 17],           accent: "#c4304a" },
  { key: "lost-in-anger",   situation: { en: "Someone has insulted me publicly.",             zh: "有人公开侮辱了我。" },                                relevant: [12, 17],                  accent: "#c4304a" },
  { key: "fear-failing",    situation: { en: "I am afraid I will fail.",                       zh: "我害怕自己会失败。" },                                relevant: [4, 8, 18, 26, 27, 38],   accent: "#8a5bb3" },
  { key: "partner-choice",  situation: { en: "I am about to choose a partner / co-founder.",   zh: "我正要选一个合伙人 / 联合创始人。" },                relevant: [14, 15, 30, 35],         accent: "#2eb88c" },
  { key: "money-attitude",  situation: { en: "I have come into more money than I am used to.", zh: "我手上的钱比我习惯的多了。" },                       relevant: [25, 29, 31, 32, 33],     accent: "#d4af55" },
  { key: "no-luck",         situation: { en: "Other people seem luckier than me.",             zh: "别人似乎都比我运气好。" },                            relevant: [6, 10, 21, 28],          accent: "#8aa5bf" },
  { key: "tired-of-it",     situation: { en: "I am tired and want to quit.",                   zh: "我累了，想放弃。" },                                  relevant: [8, 26, 27, 32, 36, 38], accent: "#2eb88c" },
];

/* ============================================================
   SECTION 5 — META-MODEL — 8-AXIS VIRTUE RADAR
   Virtue Capacity = Diligence + Decisiveness + Patience +
                     Partnership + Strategy + Wealth-Discipline +
                     Spirit + Courage
   (VirtueRadar)
   ============================================================ */
export type Virtue = { sym: string; name: Bi; gloss: Bi; letters: number[] };
export const VIRTUES: Virtue[] = [
  { sym: "D", name: { en: "Diligence",       zh: "勤" },       gloss: { en: "Showing up; one more hour, repeated.", zh: "到场；多做一小时，反复。" },           letters: [1, 24, 27] },
  { sym: "X", name: { en: "Decisiveness",     zh: "决" },       gloss: { en: "Decide in the room you are in.",       zh: "在你此刻所在之屋里决断。" },           letters: [5, 7, 17] },
  { sym: "P", name: { en: "Patience",         zh: "忍" },       gloss: { en: "Hold without freezing.",                zh: "持而不僵。" },                          letters: [8, 17, 26] },
  { sym: "C", name: { en: "Partnership",      zh: "伴" },       gloss: { en: "Pick the company you keep.",            zh: "择你共行之人。" },                      letters: [14, 15, 30, 35] },
  { sym: "S", name: { en: "Strategy",         zh: "谋" },       gloss: { en: "Redraw the map.",                       zh: "重画地图。" },                          letters: [10, 16, 20] },
  { sym: "M", name: { en: "Wealth-discipline", zh: "财" },      gloss: { en: "Money serves; it does not rule.",       zh: "钱为我用，不为我主。" },                letters: [29, 31, 33] },
  { sym: "V", name: { en: "Spirit",           zh: "魂" },       gloss: { en: "Feed the soul like a body.",            zh: "喂养灵魂如喂养身体。" },                letters: [22, 32, 36] },
  { sym: "B", name: { en: "Courage",          zh: "胆" },       gloss: { en: "Walk into the room you fear.",           zh: "走进你害怕的房间。" },                  letters: [6, 11, 37, 38] },
];

export type Profile = { key: "young" | "midcareer" | "elder"; name: Bi; note: Bi };
export const PROFILES: Profile[] = [
  { key: "young",     name: { en: "Young reader",    zh: "年轻读者" }, note: { en: "Pay attention first to Diligence, Decisiveness, Patience, Courage.",  zh: "先关注：勤、决、忍、胆。" } },
  { key: "midcareer", name: { en: "Mid-career",      zh: "职业中段" }, note: { en: "Pay attention first to Partnership, Strategy, Wealth-discipline.",  zh: "先关注：伴、谋、财。" } },
  { key: "elder",     name: { en: "Late career",     zh: "晚年" },     note: { en: "Pay attention first to Spirit, Wealth-return, Standing in the World.", zh: "先关注：魂、回馈、立世。" } },
];

/* ============================================================
   SECTION 6 — RECURSIVE READING ENGINE
   (LetterRecursion — 10 levels at which the book can be read)
   ============================================================ */
export type RecursionLayer = { k: string; name: Bi; scale: Bi; move: Bi; color: string };
export const RECURSION_LAYERS: RecursionLayer[] = [
  { k: "line",    name: { en: "A line",            zh: "一句" },     scale: { en: "one aphorism",    zh: "一则格言" },     move: { en: "Carry one maxim into the morning. Almost free.",     zh: "把一则格言带进早晨。几乎免费。" },          color: "#d4af55" },
  { k: "letter",  name: { en: "A letter",           zh: "一封" },     scale: { en: "5 minutes",       zh: "5 分钟" },        move: { en: "Read one whole letter. Let one paragraph sit.",        zh: "完整读一封信，让其中一段安静地坐着。" },      color: "#d4af55" },
  { k: "room",    name: { en: "A room",             zh: "一室" },     scale: { en: "7–9 letters",      zh: "7–9 封" },        move: { en: "Read one thematic room and one question of your own.", zh: "读一间主题之室，并问自己一个问题。" },        color: "#2eb88c" },
  { k: "book",    name: { en: "The book",            zh: "全书" },     scale: { en: "an afternoon",     zh: "一个下午" },       move: { en: "Read straight through. Underline as you go.",             zh: "一气读完。边读边划。" },                       color: "#c4304a" },
  { k: "quarter", name: { en: "A quarter",          zh: "一季" },     scale: { en: "3 months",          zh: "3 个月" },        move: { en: "Apply one letter per week. Twelve letters per quarter.", zh: "每周应用一封；一季十二封。" },                color: "#c4304a" },
  { k: "year",    name: { en: "A year",              zh: "一年" },     scale: { en: "12 months",         zh: "12 个月" },       move: { en: "Reread once. Most letters mean something new.",          zh: "重读一遍。多数信会换了意义。" },              color: "#d4af55" },
  { k: "decade",  name: { en: "A decade",           zh: "一旬" },     scale: { en: "10 years",          zh: "10 年" },         move: { en: "Notice which letters you used to hate. Forgive them.",   zh: "留意当年你最讨厌的几封——原谅它们。" },        color: "#8a5bb3" },
  { k: "career",  name: { en: "A career",            zh: "一职" },     scale: { en: "30 years",          zh: "30 年" },         move: { en: "The book is not the same book. You are not the same reader.", zh: "书已非那本书；读者亦非那位读者。" },        color: "#8a5bb3" },
  { k: "family",  name: { en: "A family",            zh: "一家" },     scale: { en: "two generations",    zh: "两代" },          move: { en: "Hand it to your own son or daughter. With the caveat.", zh: "把书递给自己的儿女——附上那条提醒。" },        color: "#2eb88c" },
  { k: "wisdom",  name: { en: "Wisdom",              zh: "智" },      scale: { en: "open horizon",       zh: "敞开的视域" },    move: { en: "Realize the letters were never really about money.",    zh: "意识到：这些信本就不是关于钱的。" },           color: "#d4af55" },
];
