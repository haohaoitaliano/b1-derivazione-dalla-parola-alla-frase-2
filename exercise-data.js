(function (root, factory) {
  "use strict";
  var data = factory();
  if (typeof module === "object" && module.exports) module.exports = data;
  root.HAOHAO_DERIVAZIONE = data;
}(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var part2 = [
    ["importante", ["importanza", "importantezza", "importazione"], 0, "重要性"],
    ["elegante", ["eleganza", "elegantità", "elegazione"], 0, "优雅"],
    ["intelligente", ["intelligentità", "intelligenza", "intelligentazione"], 1, "智慧；智力"],
    ["ignorante", ["ignorazione", "ignorantità", "ignoranza"], 2, "无知"],
    ["differente", ["differenza", "differentità", "differenzione"], 0, "差异"],
    ["presente", ["presentità", "presenza", "presentanza"], 1, "在场；存在"],
    ["conoscere", ["conoscenza", "conoscimento", "conoscità"], 0, "知识；了解"],
    ["lavare", ["lavità", "lavaggio", "lavanza"], 1, "清洗"],
    ["leggere", ["leggianza", "leggità", "lettura"], 2, "阅读"],
    ["scrivere", ["scrittura", "scrivenza", "scrività"], 0, "写作；书写"],
    ["mangiare", ["mangiabile", "mangiibile", "mangiità"], 0, "可食用的"],
    ["riciclare", ["riciclibile", "riciclità", "riciclabile"], 2, "可回收的"],
    ["leggere", ["leggabile", "leggibile", "leggità"], 1, "清晰可读的"],
    ["attivare", ["attivibile", "attivabile", "attivanza"], 1, "可激活的"],
    ["fare", ["fattibile", "fattabile", "fattità"], 0, "可行的"],
    ["responsabile", ["responsabillità", "responsabilezza", "responsabilità"], 2, "责任"],
    ["utile", ["utilezza", "utilità", "utilanza"], 1, "用处；实用性"],
    ["possibile", ["possibilità", "possibilezza", "possibilanza"], 0, "可能性"],
    ["funzionale", ["funzionalità", "funzionalanza", "funzionalezza"], 0, "功能；实用性"],
    ["difficile", ["difficilezza", "difficoltà", "difficilanza"], 1, "困难"],
  ].map(function (item, index) {
    return { id: "p2-" + (index + 1), prompt: item[0] + " → ?", options: item[1], answer: item[2], explanation: "正确答案：" + item[1][item[2]] + "（" + item[3] + "）。" };
  });

  var contextRows = [
    ["Lo studio è molto ______.", ["importante", "importanza", "importanze"], 0, "这里需要形容词，放在 è molto 后描述 lo studio。"],
    ["L'insegnante sottolinea l'______ dello studio.", ["importante", "importanza", "importanti"], 1, "这里需要名词。L'importanza dello studio 表示“学习的重要性”。"],
    ["Haohao è un'insegnante ______.", ["responsabilità", "responsabile", "responsabili"], 1, "这里需要形容词描述 insegnante；单数形式是 responsabile。"],
    ["Haohao ha molte ______.", ["responsabile", "responsabili", "responsabilità"], 2, "molte 后需要名词；responsabilità 的单复数形式相同。"],
    ["Questi materiali sono ______.", ["riciclare", "riciclabili", "riciclaggio"], 1, "这里需要形容词，并与复数名词 materiali 配合：riciclabili。"],
    ["L'IA contribuisce allo ______ della società.", ["sviluppare", "sviluppo", "sviluppato"], 1, "这里需要名词。Lo sviluppo della società 表示“社会的发展”。"],
    ["Dobbiamo ______ la biodiversità.", ["rispetto", "rispettoso", "rispettare"], 2, "情态动词 dobbiamo 后使用动词原形 rispettare。"],
    ["Il mondo diventa più ______ dei problemi ambientali.", ["consapevolezza", "consapevole", "consapevoli"], 1, "这里需要形容词；主语 il mondo 是单数，所以用 consapevole。"],
    ["Questa spiegazione è molto ______.", ["utilità", "utile", "utili"], 1, "这里需要形容词描述 questa spiegazione：utile。"],
    ["Non possiamo negare l'______ della tecnologia.", ["utile", "utili", "utilità"], 2, "定冠词 l' 后需要名词：l'utilità della tecnologia。"],
    ["Ho una buona ______ della cultura italiana.", ["conoscere", "conoscenza", "conosciuto"], 1, "una buona 后需要阴性名词：conoscenza。"],
    ["Vorrei ______ meglio la cultura italiana.", ["conoscenza", "conoscere", "conosciuto"], 1, "vorrei 后需要动词原形：conoscere。"],
    ["Ci sono molte differenze ______ tra Italia e Cina.", ["cultura", "culturale", "culturali"], 2, "这里需要形容词描述 differenze，并与其保持复数一致。"],
    ["Dobbiamo rispettare tutte le ______.", ["culturali", "culture", "culturale"], 1, "tutte le 后需要复数名词：culture。"],
    ["Questo progetto è ______.", ["fattibile", "fare", "fatto"], 0, "这里需要形容词表示“可行的”：fattibile。"],
    ["Esiste la ______ di realizzare questo progetto.", ["possibile", "possibilità", "possibili"], 1, "定冠词 la 后需要名词：possibilità。"],
    ["Ammiro l'______ di quella signora.", ["elegante", "eleganti", "eleganza"], 2, "这里需要名词：l'eleganza di quella signora。"],
    ["La ______ è importante quando si impara una lingua.", ["paziente", "pazienza", "pazienti"], 1, "定冠词 la 后需要名词：pazienza。"],
    ["I ragazzi ______ troppo il cellulare.", ["uso", "usano", "utilizzabile"], 1, "这里需要动词作谓语，主语是 i ragazzi，所以使用第三人称复数 usano。"],
    ["L'______ eccessivo del cellulare può causare problemi.", ["usare", "usano", "uso"], 2, "这里需要名词作主语：l'uso eccessivo del cellulare。"],
  ];
  var part3 = contextRows.map(function (item, index) {
    return { id: "p3-" + (index + 1), prompt: item[0], options: item[1], answer: item[2], explanation: "正确答案：" + item[1][item[2]] + "。" + item[3] };
  });

  var part4 = [
    { source: "Lo studio è molto importante.", target: "L'insegnante sottolinea l'{{0}} dello studio.", answers: ["importanza"], translation: "老师强调学习的重要性。" },
    { source: "Quella signora è molto elegante.", target: "Ammiro l'{{0}} di quella signora.", answers: ["eleganza"], translation: "我很欣赏那位女士的优雅。" },
    { source: "Haohao è un'insegnante responsabile.", target: "Haohao ha molte {{0}}.", answers: ["responsabilità"], translation: "好好有很多责任。" },
    { source: "Il cellulare è molto utile.", target: "Non possiamo negare l'{{0}} del cellulare.", answers: ["utilità"], translation: "我们不能否认手机的用处。" },
    { source: "La tecnologia si sviluppa rapidamente.", target: "Lo {{0}} della tecnologia è {{1}}.", answers: ["sviluppo", "rapido"], translation: "科技的发展很快。", relation: true },
    { source: "Conosco bene la cultura italiana.", target: "Ho una buona {{0}} della cultura italiana.", answers: ["conoscenza"], translation: "我很了解意大利文化。" },
    { source: "È possibile realizzare questo progetto.", target: "Esiste la {{0}} di realizzare questo progetto.", answers: ["possibilità"], translation: "存在实现这个项目的可能性。" },
    { source: "I ragazzi usano troppo il cellulare.", target: "L'{{0}} del cellulare da parte dei ragazzi è eccessivo.", answers: ["uso"], translation: "年轻人使用手机过度。" },
    { source: "Queste tradizioni sono molto diverse.", target: "C'è una grande {{0}} di tradizioni.", answers: ["diversità"], translation: "传统非常多样。" },
    { source: "Dobbiamo rispettare la natura.", target: "Il {{0}} della natura è fondamentale.", answers: ["rispetto"], translation: "尊重自然至关重要。" },
  ].map(function (item, index) { item.id = "p4-" + (index + 1); return item; });

  var translationRows = [
    ["学习很重要。", ["Lo studio è molta importanza.", "Lo studio è molto importante.", "Lo studio ha molto importante."], 1, "形容词 importante 放在 è molto 后描述 lo studio。"],
    ["老师强调学习的重要性。", ["L'insegnante sottolinea importante lo studio.", "L'insegnante sottolinea lo studio importanza.", "L'insegnante sottolinea l'importanza dello studio."], 2, "这里需要名词 l'importanza，并使用 dello studio。"],
    ["那位女士很优雅。", ["Quella signora è molto elegante.", "Quella signora ha molta elegante.", "Quella signora è molto eleganza."], 0, "essere 后用形容词 elegante 描述 signora。"],
    ["我很欣赏那位女士的优雅。", ["Ammiro elegante quella signora.", "Ammiro l'eleganza di quella signora.", "Ammiro quella signora di eleganza."], 1, "动词 ammirare 后接名词 l'eleganza。"],
    ["好好是一位负责任的老师。", ["Haohao è un'insegnante responsabilità.", "Haohao ha un'insegnante responsabile.", "Haohao è un'insegnante responsabile."], 2, "形容词 responsabile 描述 insegnante。"],
    ["好好有很多责任。", ["Haohao ha molte responsabilità.", "Haohao è molte responsabilità.", "Haohao ha molto responsabile."], 0, "avere 后接名词 responsabilità；其复数形式不变。"],
    ["手机很有用。", ["Il cellulare ha molto utile.", "L'utilità è molto cellulare.", "Il cellulare è molto utile."], 2, "形容词 utile 放在 è molto 后描述 cellulare。"],
    ["我们不能否认手机的用处。", ["Non possiamo negare utile il cellulare.", "Non possiamo negare l'utilità del cellulare.", "Non possiamo l'utilità negare del cellulare."], 1, "这里需要名词 l'utilità，并使用 del cellulare。"],
    ["科技发展得很快。", ["La tecnologia si sviluppo rapidamente.", "La tecnologia si sviluppa rapidamente.", "La tecnologia si sviluppa rapido."], 1, "si sviluppa 是变位后的动词；rapidamente 是修饰动词的副词。"],
    ["科技的发展很快。", ["Lo sviluppo della tecnologia è rapido.", "La sviluppo della tecnologia è rapido.", "Lo sviluppo della tecnologia è rapidamente."], 0, "sviluppo 是阳性名词；rapido 是描述它的形容词。"],
    ["我们应该尊重自然。", ["Dobbiamo rispetto la natura.", "Dobbiamo rispettare la natura.", "Dobbiamo rispettano la natura."], 1, "dobbiamo 后使用动词原形 rispettare。"],
    ["对自然的尊重很重要。", ["Il rispetto della natura è importante.", "Il rispetto della natura è importanza.", "La natura rispetto è importante."], 0, "这里用名词 il rispetto 作主语，用形容词 importante 作表语。"],
  ];
  var part5 = translationRows.map(function (item, index) {
    return { id: "p5-" + (index + 1), group: Math.floor(index / 2) + 1, prompt: item[0], options: item[1], answer: item[2], explanation: "正确答案：" + item[1][item[2]] + " " + item[3] };
  });

  return {
    part2: part2,
    part3: part3,
    part4: part4,
    part5: part5,
    familyGroups: [
      { title: "Gruppo 1 · Aggettivo → Nome", rule: "-ante / -ente → -anza / -enza", rows: [["importante", "l'importanza", "重要的 → 重要性"], ["elegante", "l'eleganza", "优雅的 → 优雅"], ["ignorante", "l'ignoranza", "无知的 → 无知"], ["intelligente", "l'intelligenza", "聪明的 → 智慧"], ["differente", "la differenza", "不同的 → 差异"], ["presente", "la presenza", "在场的 → 在场"], ["assente", "l'assenza", "缺席的 → 缺席"], ["paziente", "la pazienza", "耐心的 → 耐心"], ["competente", "la competenza", "有能力的 → 能力"], ["indipendente", "l'indipendenza", "独立的 → 独立"]] },
      { title: "Gruppo 2 · Verbo → Aggettivo", rule: "-abile / -ibile · 通常表示“可以……的”", rows: [["mangiare", "mangiabile", "吃 → 可食用的"], ["lavare", "lavabile", "洗 → 可洗的"], ["leggere", "leggibile", "读 → 清晰可读的"], ["attivare", "attivabile", "激活 → 可激活的"], ["utilizzare", "utilizzabile", "使用 → 可使用的"], ["riciclare", "riciclabile", "回收 → 可回收的"], ["realizzare", "realizzabile", "实现 → 可实现的"], ["comprendere", "comprensibile", "理解 → 可理解的"], ["fare", "fattibile", "做 → 可行的"], ["sostenere", "sostenibile", "支持 → 可持续的"]] },
      { title: "Gruppo 3 · Aggettivo → Nome", rule: "-ità / -tà", rows: [["responsabile", "la responsabilità", "负责任的 → 责任"], ["possibile", "la possibilità", "可能的 → 可能性"], ["disponibile", "la disponibilità", "可用的 → 可用性"], ["sostenibile", "la sostenibilità", "可持续的 → 可持续性"], ["utile", "l'utilità", "有用的 → 用处"], ["funzionale", "la funzionalità", "实用的 → 功能"], ["difficile", "la difficoltà", "困难的 → 困难"], ["facile", "la facilità", "容易的 → 容易"], ["diverso", "la diversità", "不同的 → 多样性"], ["conviviale", "la convivialità", "友好欢聚的 → 欢聚氛围"]] },
      { title: "Gruppo 4 · Altre famiglie", rule: "其他常见词族", rows: [["lavare", "il lavaggio", "洗 → 清洗"], ["conoscere", "la conoscenza", "认识 → 知识"], ["leggere", "la lettura", "读 → 阅读"], ["scrivere", "la scrittura", "写 → 写作"], ["cuocere", "la cottura", "烹饪 → 烹饪"], ["sviluppare", "lo sviluppo", "发展 → 发展"], ["usare", "l'uso", "使用 → 使用"], ["rispettare", "il rispetto", "尊重 → 尊重"], ["scegliere", "la scelta", "选择 → 选择"], ["consapevole", "la consapevolezza", "有意识的 → 认识"]] },
    ],
  };
}));
