import React, { useMemo, useState } from 'react';

const results = {
  A: {
    name: 'PPT缝合怪', subtitle: '历史版本考古学家', poster: '没有我做不出的版本，只有我没见过的 final。',
    description: '你不是在做 PPT，你是在替这个部门收拾记忆碎片。别人一句“你参考下之前版本”，你就要在 final、final2、final_真的最终版里做考古。你真正的工作，不是创作，而是把前人留下的灾难重新排版成另一场灾难。',
    symptoms: ['看到文件夹就开始自动寻找“最像最终版”的那个', '内容有没有逻辑先不说，版式必须先像能交的', '能从 8 个互相打架的旧文件里缝出 1 份“看着还行”的东西'],
    talent: '你有一种诡异但非常实用的能力：把混乱包装成秩序，把拼凑包装成方案。',
    risk: '你太容易沉迷于“先把它做出来”，最后做出来一份很好看的错误答案。',
    advice: '下次打开历史版本之前，先问一句：这玩意到底是要讲清楚，还是只要看起来像讲清楚了？',
    share: '我不是不会原创，我只是尊重历史版本。'
  },
  B: {
    name: '已读装忙人', subtitle: '忙感氛围制造大师', poster: '我最大的工作成果，是让所有人相信我一直在工作。',
    description: '你最强的不是交付能力，是状态管理。你可以什么都还没做，但只要你表情够沉稳、页面开得够多、回复里带一句“我先看下”，全世界都会默认你正在推进一个不能被打扰的大事。某种意义上，你已经提前学会了职场最核心的表演。',
    symptoms: ['桌面永远同时开着好几个很像在工作的页面', '一句“收到，我看下”能为你争取半小时人生缓冲带', '哪怕只是发呆，也能营造出一种“我现在很关键”的气场'],
    talent: '你深刻理解一个现实：很多时候，别人先看你的状态，再判断你的价值。',
    risk: '装忙是一种高风险爱好，因为大家一旦信了，就真的会把活往你身上堆。',
    advice: '继续演没问题，但偶尔记得真的做一点，不然你迟早会从氛围组选手变成背锅组选手。',
    share: '我最大的工作成果，是让所有人相信我一直在工作。'
  },
  C: {
    name: '会议点头器', subtitle: '沉默会议稳定装置', poster: '听没听懂不重要，重要的是点得很专业。',
    description: '你是会议室里的秩序守护神。别人负责输出观点，你负责稳定气氛；别人负责说黑话，你负责在恰当的时候点头，给他们一种“自己讲得挺有道理”的心理支持。你未必听懂了，但你一定让场面看起来没有彻底垮掉。',
    symptoms: ['会记一堆笔记，回头一看像外星人留下的符号', '被突然 cue 到时，总能说出一句正确但没什么用的话', '散会后才真正开始理解刚刚那场会究竟在干嘛'],
    talent: '你拥有高级职场拟态：在听不懂的时候，依然能让自己看起来像参与了思考。',
    risk: '点头太熟练，别人会误以为你真懂，然后下一场就把活分给你。',
    advice: '少当气氛组，多当提问组。毕竟一句“我确认下这里的意思”能少救你很多次场。',
    share: '我在会议里最大的贡献，是稳定地点头。'
  },
  D: {
    name: '截图存档仙人', subtitle: '信息囤积型实习生', poster: '我没有不会的内容，只有暂时没翻到的截图。',
    description: '你不是在工作，你是在建设自己的赛博资料坟场。流程要截图，重点要截图，别人说得好也要截图，仿佛只要先存下来，未来的你就会自动成长为一个能看懂这一切的人。可惜现实是：你只是把问题从屏幕搬进了相册。',
    symptoms: ['相册里永远有几个“工作重点”“工作重点2”“最新工作重点”文件夹', '看到任何像知识点的东西都会本能保存', '真正要找的时候，关键那张图会像人间蒸发一样消失'],
    talent: '你对信息极其敏感，知道什么看起来像以后会用上的东西。',
    risk: '你经常把“我已经存了”误会成“我已经会了”。这两者之间，隔着一整段真实成长。',
    advice: '截图可以继续截，但请偶尔整理一下，不然你只是个高强度囤货型打工人。',
    share: '我没有不会的内容，只有暂时没翻到的截图。'
  },
  E: {
    name: '边界试探师', subtitle: '礼貌版责任划分专家', poster: '这活不是不能干，但我想先知道凭什么是我干。',
    description: '你最大的本事，不是拒绝任务，而是用一种让人几乎无法生气的方式，把责任边界重新踢回桌面。你很早就意识到，实习生如果不学会问清楚“做到哪一步”，最后就会被默认等于“做到死”。所以你看起来礼貌，实际上非常清醒。',
    symptoms: ['对“你先帮忙看一下”这类话术有本能警惕', '接任务前总想先确认范围、深度和归属', '擅长把一句“我先确认下”说出法律咨询的感觉'],
    talent: '你比很多人更早看懂职场真相：不是活越多越值钱，而是边界越清楚越不容易变成人形接口。',
    risk: '要是表达太迂回，对方没听懂，你最后还是会礼貌地把活接回来。',
    advice: '下次除了问边界，顺手把你愿意负责的部分也说出来。这样你就不是在推活，而是在定义合作。',
    share: '我不是在推活，我是在确认我的人生边界。'
  },
  F: {
    name: 'Deadline复活者', subtitle: '极限状态觉醒型选手', poster: '我不是拖延，我只是习惯在绝望中觉醒。',
    description: '你白天像掉线，晚上像通天代。平时看起来情绪稳定、节奏散漫、仿佛一切都还早，直到 deadline 靠近的那一刻，你体内某种远古求生机制被唤醒，开始以一种近乎报复性的速度输出。你不相信提前准备，你相信绝境激发潜能。',
    symptoms: ['白天像在熟悉背景，晚上才像真正进入任务', '越接近截止时间，脑子越突然变清醒', '平时回消息慢，一到 ddl 前像客服系统开了自动回复'],
    talent: '你在高压环境下的爆发力真的很强，强到偶尔连你自己都被自己吓到。',
    risk: '你把每次死里逃生都误认为自己掌握了节奏，其实只是运气和肾上腺素暂时站在你这边。',
    advice: '你不需要提前准备很多，只要比现在提早半小时开始，你的人生就会温柔很多。',
    share: '我不是拖延，我只是习惯在绝望中觉醒。'
  },
  G: {
    name: '职场礼貌过载人', subtitle: '高浓度礼貌型打工预备役', poster: '我不是在上班，我是在进行礼貌浓度测试。',
    description: '你明明只是想问个链接，最后发出去的消息却像一封中英联合建交公函。你在公司最大的专业能力不一定是业务，而是得体。你怕自己显得不懂事、不专业、不礼貌，于是每句话都要加缓冲、加称呼、加语气，最后把一个本来五秒能问完的问题写成三段。',
    symptoms: ['发消息之前会反复删改，像在写外交辞令', '高频使用“不好意思打扰啦”“辛苦您啦”', '别人一句“收到”就完了，你一句“谢谢老师辛苦啦”能打满半屏'],
    talent: '你非常擅长照顾别人的情绪和阅读体验，这其实是很多人根本没有的能力。',
    risk: '你礼貌得太完整了，完整到有时候别人都没看明白你到底要什么。',
    advice: '继续礼貌，但把需求顶到最前面。你不是来参选最温柔实习生的，你是来把事问明白的。',
    share: '我不是在上班，我是在进行礼貌浓度测试。'
  },
  H: {
    name: '工位拟态王', subtitle: '办公室原住民模拟器', poster: '我最擅长的工作，是看起来已经在这干了三年。',
    description: '你非常懂“像”这件事。抱着电脑走快一点，表情稳一点，说话少一点，别人就会自动把你脑补成一个已经熟悉流程、正在跨部门协调的成熟职场人。你不一定真的会，但你很会让自己看起来像会。你本质上是办公室环境里的高级拟态生物。',
    symptoms: ['走去接水都像刚结束一个重要对接', '坐在工位上有一种“我很熟这里”的松弛感', '没活的时候也能表现出一种忙得很有逻辑的秩序感'],
    talent: '你适应环境的能力很强，知道怎么快速让自己融进一个陌生系统。',
    risk: '你装得太像了，别人就真的会按“老员工标准”来默认你懂。',
    advice: '气场可以先到位，但知识也得慢慢跟上，不然你会在高拟态和低理解之间来回横跳。',
    share: '我最擅长的工作，是看起来已经在这干了三年。'
  },
  I: {
    name: '术语复读机', subtitle: '黑话快速习得型实习生', poster: '虽然我还没懂业务，但我已经会对齐颗粒度了。',
    description: '你进入一家公司之后，学得最快的不是业务逻辑，而是组织方言。抓手、闭环、颗粒度、承接、对齐，这些词像空气一样进入你的身体。你不一定真的更懂了，但你已经能在任何场合里说出一种“我参与过很多复盘”的感觉。',
    symptoms: ['越紧张越爱往句子里塞黑话', '开口就像在做季度总结，不像在问问题', '有时候一句话说完，别人和自己都不太确定具体是什么意思'],
    talent: '你对团队的语言系统非常敏锐，知道一个组织靠什么词维持自己的专业幻觉。',
    risk: '术语说久了，你会开始用抽象掩盖不确定，最后把自己也绕进去。',
    advice: '黑话可以说，但最好心里有个翻译器。每说一个抽象词，都问问自己：它具体是让我干嘛？',
    share: '虽然我还没懂业务，但我已经会对齐颗粒度了。'
  },
  J: {
    name: '杂活许愿池', subtitle: '公司人形补丁系统', poster: '所有“你顺手一下”的尽头，都是我。',
    description: '你身上有一种很倒霉但也很实用的气质：看起来什么都能顺手做一下。于是拉表、改字、核对、记录、追人、补位，全都会慢慢向你聚集。你不是主动抢活，你只是过于像一个不会拒绝的万能接口。公司没了你可能也能转，但会卡。',
    symptoms: ['一天到晚都在做“小事”，但一天还是被填满', '总有人对你说“这个也麻烦你顺手一下”', '看起来活都不大，叠起来却足够把人做成工具人'],
    talent: '你很稳定，很多零碎事情经过你手里不会炸，这种可靠在团队里非常稀缺。',
    risk: '长期当补丁的后果就是，大家都记得你很好用，却不一定记得你真正擅长什么。',
    advice: '可以继续救场，但偶尔也要给自己抢一个能写进成果里的完整任务。',
    share: '我不是实习生，我是公司人形补丁。'
  },
  K: {
    name: '汇报表演家', subtitle: '成果叙事型实习生', poster: '活干了三分，汇报讲出七分半。',
    description: '你非常明白，职场里“做了”和“被看见做了”从来不是一回事。于是你学会了给每一件小事找到一个更像成果的叙事包装：改了两页叫优化表达结构，催了几个人叫推进跨部门协同，找了点资料叫做前期调研。你不是在吹，你是在替自己的劳动做公关。',
    symptoms: ['特别会做阶段性同步，哪怕阶段只有一点点', '很懂哪些词能让成果显得更像成果', '别人做得多但说不明白，你做得一般但说得像一条完整故事线'],
    talent: '你有很强的成果叙事能力，知道怎么让自己的存在感不被埋没。',
    risk: '当包装长期跑在内容前面，就会变成一种危险的职业魔术。',
    advice: '继续会讲，但别只会讲。最理想的状态是你既有内容，又有语言，不是只有语言。',
    share: '我没有夸大，我只是替我的小成果争取体面。'
  },
  L: {
    name: '情绪稳定的崩溃人', subtitle: '静音内耗型职场新人', poster: '表面：好的没问题。内心：我真的不会。',
    description: '你看起来特别稳，稳到别人会误以为你适应得很好。实际上你只是把崩溃调成了静音。收到任务时你会礼貌回复、冷静记录、点头示意，像一个可靠的正常人；但同一时间，你的内心已经完成了从“完了”到“我要不要连夜跑路”的十级跳。',
    symptoms: ['表面云淡风轻，内心鸡飞狗跳', '越想表现稳，越容易在心里偷偷把自己骂一顿', '很少显露情绪，但下班后会在脑内无限复盘今天每个细节'],
    talent: '你其实很能扛，能在情绪翻江倒海的时候把场面维持住。',
    risk: '你太会忍了，忍到别人根本不知道你已经快到极限，只会继续默认你“挺稳的”。',
    advice: '别总当那个情绪最稳定的人。学会求助，不丢人；一直静音崩溃，才真的伤身体。',
    share: '我在公司最稳定的状态，就是稳定地崩溃。'
  }
};

const questions = [
  { id: 1, title: '刚进公司第一周，你最先掌握的，不是业务，而是：', options: [
    { text: '如何从 8 个 final 里找出真·最终版', type: 'A' },
    { text: '如何在工位上看起来像很忙', type: 'B' },
    { text: '如何在会议里点出灵魂共鸣', type: 'C' },
    { text: '如何把有用没用的全先截图', type: 'D' },
  ]},
  { id: 2, title: '老板发来一句“这个你先看一下”，你脑子里最真实的弹幕是：', options: [
    { text: '“看到什么程度，咱先说清楚。”', type: 'E' },
    { text: '“不急，我一般最后觉醒。”', type: 'F' },
    { text: '“好的，我先包装成一个进展。”', type: 'K' },
    { text: '“完了，但先回收到。”', type: 'L' },
  ]},
  { id: 3, title: '下面哪句话，最像你一天里说过 20 次的：', options: [
    { text: '“不好意思打扰啦，辛苦您啦～”', type: 'G' },
    { text: '“这块还是要先对齐一下抓手。”', type: 'I' },
    { text: '“这个我也可以顺手做一下。”', type: 'J' },
    { text: '“我先去对接一下。”', type: 'H' },
  ]},
  { id: 4, title: '开会到一半，所有人突然沉默。你的标准动作是：', options: [
    { text: '继续点头，仿佛我正在消化战略', type: 'C' },
    { text: '说一句“我觉得这里可以再细化一下”', type: 'I' },
    { text: '火速截图，准备散会后自学', type: 'D' },
    { text: '皱眉假装思考，其实灵魂已离会', type: 'L' },
  ]},
  { id: 5, title: '别人说“你帮我简单整理下资料就行”，你会先：', options: [
    { text: '考古历史版本，看前人到底怎么死的', type: 'A' },
    { text: '先把目录和版式做得像回事', type: 'K' },
    { text: '先确认一下，这个活到底算谁的', type: 'E' },
    { text: '先放着，等 deadline 逼我重生', type: 'F' },
  ]},
  { id: 6, title: '你在工位上最想维持的气质是：', options: [
    { text: '我很重要，别随便打断我', type: 'B' },
    { text: '我刚开完一个很高级的会', type: 'H' },
    { text: '虽然我是实习生，但我听起来很懂', type: 'I' },
    { text: '表面平静，内心先别管', type: 'L' },
  ]},
  { id: 7, title: '同事发来一段你完全看不懂的话，你第一步通常是：', options: [
    { text: '先礼貌回复，再偷偷去查', type: 'G' },
    { text: '先说“收到我看下”，争取缓冲时间', type: 'B' },
    { text: '先截下来，留给未来的自己', type: 'D' },
    { text: '先翻之前有没有类似版本能抄', type: 'A' },
  ]},
  { id: 8, title: '你的隐形超能力更像哪一种：', options: [
    { text: '把小活讲出项目汇报的气势', type: 'K' },
    { text: '让大家默认我现在很忙', type: 'B' },
    { text: '把别人不想碰的碎活全接住', type: 'J' },
    { text: '在不撕破脸的前提下试探边界', type: 'E' },
  ]},
  { id: 9, title: '如果今天晚上 6 点交东西，你白天大概率在：', options: [
    { text: '酝酿情绪，晚上再发光', type: 'F' },
    { text: '一边稳住表情，一边偷偷崩', type: 'L' },
    { text: '改消息措辞，确保礼貌得体', type: 'G' },
    { text: '满世界翻资料和旧截图续命', type: 'D' },
  ]},
  { id: 10, title: '你和“历史版本”的关系，更像是：', options: [
    { text: '它们不是文件，是我真正的老师', type: 'A' },
    { text: '每个都叫 final，看得我想报警', type: 'A' },
    { text: '它们非常适合被我写进汇报里', type: 'K' },
    { text: '看不懂没关系，先沿用再说', type: 'C' },
  ]},
  { id: 11, title: '同事最可能在什么场景下想起你：', options: [
    { text: '“这个零碎事找他应该能接住。”', type: 'J' },
    { text: '“这句话让他润一下会比较体面。”', type: 'G' },
    { text: '“这个烂摊子让他拼一下说不定能成。”', type: 'A' },
    { text: '“开会不能一个认真听的人都没有。”', type: 'C' },
  ]},
  { id: 12, title: '每次发消息之前，你最常进行的心理活动是：', options: [
    { text: '这句会不会不够礼貌，我再改改', type: 'G' },
    { text: '怎么说才能显得我很专业', type: 'I' },
    { text: '怎么说才能显得我推进了很多', type: 'K' },
    { text: '怎么说才能不接到更多活', type: 'E' },
  ]},
  { id: 13, title: '实习一段时间后，你最可能进化出的技能树是：', options: [
    { text: '走路都像在跨部门协调', type: 'H' },
    { text: '张口就是闭环、抓手、颗粒度', type: 'I' },
    { text: '一边内心尖叫，一边平静回复', type: 'L' },
    { text: '哪怕没干活，也像一直在推进', type: 'B' },
  ]},
  { id: 14, title: '当有人说“这个不复杂”，你的第一反应通常是：', options: [
    { text: '后面绝对还有隐藏工作量', type: 'E' },
    { text: '听起来最后大概率会落到我头上', type: 'J' },
    { text: '没事，先拖着，最后我会醒', type: 'F' },
    { text: '先点头，至于复杂不复杂以后再说', type: 'C' },
  ]},
  { id: 15, title: '下面哪个画面，最像你实习期间的名场面：', options: [
    { text: '把两页内容讲得像季度复盘', type: 'K' },
    { text: '去茶水间接个水都像去开战略会', type: 'H' },
    { text: '相册里存着一堆“工作重点2”', type: 'D' },
    { text: '嘴上说“好的没问题”，手在桌下默默深呼吸', type: 'L' },
  ]},
  { id: 16, title: '如果实习是一场生存游戏，你最常用的武器会是：', options: [
    { text: '高浓度礼貌', type: 'G' },
    { text: '最后一刻的爆种能力', type: 'F' },
    { text: '一种“我现在很忙”的气场', type: 'B' },
    { text: '“这个我也可以做”的顺手接活力', type: 'J' },
  ]}
];

const tieBreakPriority = [2, 8, 13, 15];

function computeResult(answers) {
  const scoreMap = Object.keys(results).reduce((acc, key) => ({ ...acc, [key]: 0 }), {});
  answers.forEach((a) => { if (a) scoreMap[a] += 1; });
  const sorted = Object.entries(scoreMap).sort((a, b) => b[1] - a[1]);
  let top = sorted[0][0];
  const tied = sorted.filter(([, score]) => score === sorted[0][1]).map(([k]) => k);
  if (tied.length > 1) {
    const t = tied.reduce((acc, k) => ({ ...acc, [k]: 0 }), {});
    tieBreakPriority.forEach((qid) => {
      const ans = answers[qid - 1];
      if (tied.includes(ans)) t[ans] += 1;
    });
    top = Object.entries(t).sort((a, b) => b[1] - a[1])[0][0];
  }
  const second = Object.keys(scoreMap).filter((k) => k !== top).sort((a, b) => scoreMap[b] - scoreMap[a])[0];
  return { top, second };
}

function App() {
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [current, setCurrent] = useState(0);
  const [finished, setFinished] = useState(false);

  const progress = useMemo(() => ((current) / questions.length) * 100, [current]);
  const result = useMemo(() => finished ? computeResult(answers) : null, [finished, answers]);

  const selectOption = (type) => {
    const next = [...answers];
    next[current] = type;
    setAnswers(next);
    if (current === questions.length - 1) setFinished(true);
    else setCurrent((v) => v + 1);
  };

  const restart = () => {
    setStarted(false); setAnswers(Array(questions.length).fill(null)); setCurrent(0); setFinished(false);
  };

  const copyResult = async () => {
    if (!result) return;
    const main = results[result.top];
    const deputy = results[result.second];
    const text = `我测出来是 ISTI 里的「${main.name}」\n副人格是「${deputy.name}」\n${main.share}`;
    try {
      await navigator.clipboard.writeText(text);
      alert('结果文案已复制，可以直接发给朋友了。');
    } catch {
      alert(text);
    }
  };

  if (!started) {
    return <div className="page"><div className="shell"><section className="card hero">
      <div className="badge">Intern Survival Type Indicator</div>
      <h1>ISTI 实习生生存人格测试</h1>
      <p className="lead">你以为自己只是普通实习生，其实你早就进化出了属于自己的求生系统。有人靠礼貌活着，有人靠截图续命，有人靠装忙保命，还有人一边回复“收到”，一边内心彻底离线。</p>
      <div className="chips">
        <span>PPT缝合怪</span><span>已读装忙人</span><span>工位拟态王</span><span>稳定崩溃人</span>
      </div>
      <div className="tip">本测试仅用于识别你的实习生求生人格。结果不严谨，不专业，但可能准得有点吓人。</div>
      <button className="primary" onClick={() => setStarted(true)}>开始测一测</button>
    </section></div></div>;
  }

  if (finished && result) {
    const main = results[result.top];
    const deputy = results[result.second];
    return <div className="page"><div className="shell result-shell">
      <section className="card result-hero">
        <div className="muted">你的 ISTI 类型是</div>
        <h1>{main.name}</h1>
        <p className="subtitle">{main.subtitle}</p>
        <div className="poster">{main.poster}</div>
      </section>
      <section className="card detail-card">
        <h2>你的实习生求生方式</h2>
        <p className="detail-text">{main.description}</p>
        <h2>你的典型症状</h2>
        <div className="symptoms">{main.symptoms.map((s) => <div key={s} className="symptom">{s}</div>)}</div>
        <div className="triple">
          <div className="mini"><h3>隐藏天赋</h3><p>{main.talent}</p></div>
          <div className="mini"><h3>风险点</h3><p>{main.risk}</p></div>
          <div className="mini"><h3>生存建议</h3><p>{main.advice}</p></div>
        </div>
        <div className="deputy"><div className="muted">你的隐藏副人格</div><div className="deputy-name">{deputy.name}</div><div>{deputy.subtitle}</div></div>
        <div className="share-box"><div className="muted light">适合截图发群的一句</div><div className="share-quote">{main.share}</div></div>
        <div className="actions">
          <button className="primary" onClick={copyResult}>复制我的结果</button>
          <button className="secondary" onClick={restart}>再测一次</button>
        </div>
      </section>
    </div></div>;
  }

  const question = questions[current];
  return <div className="page"><div className="shell"><section className="card question-card">
    <div className="topline"><span className="badge">第 {current + 1} / {questions.length} 题</span><span className="small">别想太久，真正的你一般在第一反应里，第二反应通常是装的。</span></div>
    <div className="progress"><div className="progress-inner" style={{ width: `${progress}%` }} /></div>
    <h1 className="question-title">{question.title}</h1>
    <div className="options">{question.options.map((op) => <button key={op.text} className="option" onClick={() => selectOption(op.type)}>{op.text}</button>)}</div>
  </section></div></div>;
}

export default App;
