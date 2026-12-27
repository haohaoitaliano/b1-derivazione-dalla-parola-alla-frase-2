(function () {
  "use strict";

  var DATA = window.HAOHAO_DERIVAZIONE;
  var STORAGE_KEY = "haohao-derivazione-parte-2-v1";
  var STEP_NAMES = [
    "Prima di iniziare", "Osserva le differenze", "Famiglie di parole",
    "Parte 2 · Completa le famiglie", "Parte 3 · Nel contesto",
    "Parte 4 · Dalla parola alla frase", "Parte 5 · Dal cinese all'italiano", "Complimenti!"
  ];
  var LETTERS = ["A", "B", "C"];

  var app = document.getElementById("app");
  var stepName = document.getElementById("step-name");
  var progressCopy = document.getElementById("progress-copy");
  var progressBar = document.getElementById("progress-bar");
  var backButton = document.getElementById("back-button");
  var nextButton = document.getElementById("next-button");
  var restartButton = document.getElementById("restart-button");
  var restartDialog = document.getElementById("restart-dialog");

  function blankExercise() {
    return { index: 0, firstCorrect: {}, wrong: {}, corrected: {}, mode: "main", correctionIds: [], correctionPos: 0, finished: false };
  }

  function defaultState() {
    return { step: 0, exercises: { part2: blankExercise(), part3: blankExercise(), part4: blankExercise(), part5: blankExercise() } };
  }

  function loadState() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (!saved || typeof saved.step !== "number" || !saved.exercises) return defaultState();
      return saved;
    } catch (error) { return defaultState(); }
  }

  var state = loadState();

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (error) { /* Safari 私密模式可能禁用存储。 */ }
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char];
    });
  }

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
    app.focus({ preventScroll: true });
  }

  function setNav(back, next, nextLabel) {
    backButton.hidden = !back;
    nextButton.hidden = !next;
    if (nextLabel) nextButton.innerHTML = nextLabel;
  }

  function render() {
    stepName.textContent = STEP_NAMES[state.step];
    progressCopy.textContent = (state.step + 1) + " / " + STEP_NAMES.length;
    progressBar.style.width = ((state.step + 1) / STEP_NAMES.length * 100) + "%";
    restartButton.hidden = false;
    if (state.step === 0) renderIntro();
    if (state.step === 1) renderObserve();
    if (state.step === 2) renderFamilies();
    if (state.step === 3) renderMultipleChoice("part2", DATA.part2, "Completa le famiglie di parole", "选择正确的派生词。", "PARTE 2");
    if (state.step === 4) renderMultipleChoice("part3", DATA.part3, "Nome, aggettivo o verbo?", "根据句子结构选择正确的单词。", "PARTE 3");
    if (state.step === 5) renderFill();
    if (state.step === 6) renderMultipleChoice("part5", DATA.part5, "Dal cinese all'italiano", "选择唯一语法正确且符合中文意思的句子。", "PARTE 5");
    if (state.step === 7) renderCompletion();
    save();
  }

  function titleBlock(kicker, title, subtitle) {
    return '<div class="title-block"><p class="part-label">' + kicker + '</p><h1 id="page-title">' + title + '</h1><p class="subtitle">' + subtitle + '</p></div>';
  }

  function renderIntro() {
    app.innerHTML = titleBlock("LA DERIVAZIONE · PARTE 2", "Dalla parola alla frase", "从单词到句子") +
      '<section class="goal-box"><strong>Saper scegliere la parola giusta nel contesto giusto.</strong><span>能够在正确的语境中选择正确的词。</span></section>' +
      '<h2 class="section-title">Prima di iniziare...</h2><p class="section-lead">先简单复习三种词性。</p>' +
      '<div class="category-grid">' +
        categoryCard("name", "NOME", "名词", "表示人、事物或概念。", "Chi? Che cosa?", "cultura · importanza · sviluppo") +
        categoryCard("adjective", "AGGETTIVO", "形容词", "描述人或事物的特点、性质或类别。", "Com'è? Di che tipo?", "culturale · importante · utile") +
        categoryCard("verb", "VERBO", "动词", "表示动作、状态或变化。", "Che cosa fa? Che cosa succede?", "studiare · conoscere · svilupparsi") +
      '</div><p class="note-box"><strong>Attenzione!</strong> 动词作谓语时，通常需要根据主语和时态进行变位。</p>';
    setNav(false, true, 'Continua <span>继续</span>');
  }

  function categoryCard(kind, it, zh, text, question, examples) {
    return '<article class="category-card ' + kind + '"><p class="category-label">' + it + ' · ' + zh + '</p><p>' + text + '</p><strong>' + question + '</strong><span class="examples-label">Esempi（比如）：</span><span class="category-examples">' + examples + '</span></article>';
  }

  function word(text, kind) { return '<span class="word ' + kind + '">' + text + '</span>'; }

  function examplePair(number, heading, first, firstZh, second, secondZh, extra) {
    return '<article class="example-pair"><div class="example-heading"><span>' + number + '</span><strong>' + heading + '</strong></div>' +
      '<div class="sentence-card"><p>' + first + '</p><small>' + firstZh + '</small></div>' +
      '<div class="sentence-card"><p>' + second + '</p><small>' + secondZh + '</small></div>' + (extra || "") + '</article>';
  }

  function renderObserve() {
    var relation = '<div class="relation-lesson">' +
      '<div class="relation-row"><span class="word adverb">rapidamente</span><span class="arrow" aria-hidden="true">→</span><span class="word verb">si sviluppa</span><small>副词修饰动词</small></div>' +
      '<div class="relation-row"><span class="word adjective">rapido</span><span class="arrow" aria-hidden="true">→</span><span class="word name">sviluppo</span><small>形容词描述名词</small></div>' +
      '<div class="quick-compare"><p><strong>rapidamente</strong>：发展得怎么样？</p><p><strong>rapido</strong>：发展是什么样的？</p></div>' +
      '<div class="discovery"><strong>你发现了吗？</strong><p>中文都是“快”，但是意大利语使用了不同的词性。当一个词的词性发生变化时，与它搭配的其他词也可能需要发生变化。</p></div></div>';
    app.innerHTML = titleBlock("OSSERVA", "Osserva le differenze!", "观察完整句子中词性与结构的变化。") +
      '<div class="legend"><span class="name">Nome 名词</span><span class="adjective">Aggettivo 形容词</span><span class="verb">Verbo 动词</span><span class="adverb">Avverbio 副词</span></div>' +
      '<div class="examples">' +
      examplePair("01", "importante / importanza", "Lo studio è " + word("importante", "adjective") + ".", "学习很重要。", "L'insegnante sottolinea l'" + word("importanza", "name") + " dello studio.", "老师强调学习的重要性。") +
      examplePair("02", "utile / utilità", "Il cellulare è molto " + word("utile", "adjective") + ".", "手机很有用。", "Non possiamo negare l'" + word("utilità", "name") + " del cellulare.", "我们不能否认手机的用处。") +
      examplePair("03", "responsabile / responsabilità", "Haohao è un'insegnante " + word("responsabile", "adjective") + ".", "好好是一位负责任的老师。", "Haohao ha molte " + word("responsabilità", "name") + ".", "好好有很多责任。") +
      examplePair("04", "svilupparsi / sviluppo", "La tecnologia " + word("si sviluppa", "verb") + " " + word("rapidamente", "adverb") + ".", "科技发展得很快。", "Lo " + word("sviluppo", "name") + " della tecnologia è " + word("rapido", "adjective") + ".", "科技的发展很快。", relation) +
      examplePair("05", "cultura / culturale", "Dobbiamo rispettare le diverse " + word("culture", "name") + ".", "我们应该尊重不同的文化。", "Dobbiamo rispettare le differenze " + word("culturali", "adjective") + ".", "我们应该尊重文化差异。") +
      examplePair("06", "usare / uso", "I ragazzi " + word("usano", "verb") + " troppo il cellulare.", "年轻人过度使用手机。", "L'" + word("uso", "name") + " eccessivo del cellulare può causare problemi.", "过度使用手机可能会带来问题。") +
      examplePair("07", "consapevole / consapevolezza", "Le persone sono più " + word("consapevoli", "adjective") + " dei problemi ambientali.", "人们更加意识到环境问题。", "È aumentata la " + word("consapevolezza", "name") + " dei problemi ambientali.", "人们对环境问题的认识提高了。") +
      '</div><section class="takeaway"><strong>Quando cambia la categoria grammaticale della parola, spesso cambia anche la struttura della frase.</strong><span>当单词的词性发生变化时，句子的结构往往也会发生变化。</span></section>';
    setNav(true, true, 'Continua <span>继续</span>');
  }

  function renderFamilies() {
    app.innerHTML = titleBlock("PARTE 1", "Scopri le famiglie di parole", "认识常见词族和构词后缀。<br>点击每组下方的按钮，查看完整词汇表。") +
      '<div class="family-list">' + DATA.familyGroups.map(function (group, groupIndex) {
        var tableId = "family-table-" + groupIndex;
        return '<section class="family-card" aria-labelledby="family-title-' + groupIndex + '">' +
          '<div class="family-heading"><h2 id="family-title-' + groupIndex + '">' + group.title + '</h2><p>' + group.rule + '</p></div>' +
          '<div class="table-wrap" id="' + tableId + '"><table><thead><tr><th>Parola di partenza</th><th>Parola derivata</th><th>中文</th></tr></thead><tbody>' +
          group.rows.map(function (row, rowIndex) {
            return '<tr' + (rowIndex > 2 ? ' class="family-extra-row" hidden' : '') + '><td data-label="原词">' + row[0] + '</td><td data-label="派生词">' + row[1] + '</td><td data-label="中文">' + row[2] + '</td></tr>';
          }).join("") +
          '</tbody></table></div><p class="family-ellipsis" aria-hidden="true">···</p>' +
          '<button class="family-toggle" type="button" aria-expanded="false" aria-controls="' + tableId + '">Mostra tutte le parole ⌄</button></section>';
      }).join("") + '</div>' +
      '<section class="attention-box"><h2>Attenzione!</h2><p><strong>Non tutti i nomi hanno un aggettivo corrispondente.</strong><br>并不是所有的名词都有对应的派生形容词。</p><p>构词规律可以帮助我们认识和记忆单词，但不能随意添加后缀来创造单词。</p></section>';
    Array.prototype.forEach.call(document.querySelectorAll(".family-toggle"), function (button) {
      button.addEventListener("click", function () {
        var card = button.closest(".family-card");
        var expanded = button.getAttribute("aria-expanded") === "true";
        Array.prototype.forEach.call(card.querySelectorAll(".family-extra-row"), function (row) {
          row.hidden = expanded;
        });
        card.querySelector(".family-ellipsis").hidden = !expanded;
        button.setAttribute("aria-expanded", String(!expanded));
        button.textContent = expanded ? "Mostra tutte le parole ⌄" : "Mostra meno ⌃ / 收起";
      });
    });
    setNav(true, true, 'Inizia gli esercizi <span>开始练习</span>');
  }

  function currentQuestion(section, questions) {
    if (section.mode === "correction") {
      var wanted = section.correctionIds[section.correctionPos];
      return questions.filter(function (question) { return question.id === wanted; })[0];
    }
    return questions[section.index];
  }

  function questionPosition(section, questions) {
    if (section.mode === "correction") return { current: section.correctionPos + 1, total: section.correctionIds.length, correction: true };
    return { current: section.index + 1, total: questions.length, correction: false };
  }

  function renderMultipleChoice(key, questions, heading, instruction, kicker) {
    var section = state.exercises[key];
    if (section.finished && section.mode === "main") { renderSectionSummary(key, questions, heading); return; }
    var question = currentQuestion(section, questions);
    var position = questionPosition(section, questions);
    app.innerHTML = titleBlock(kicker, heading, instruction) +
      '<section class="question-card"><div class="question-meta"><span>' + (position.correction ? "错题订正" : "DOMANDA") + '</span><strong>' + position.current + ' / ' + position.total + '</strong></div>' +
      '<h2 class="question-text">' + escapeHtml(question.prompt) + '</h2><div class="options" id="options"></div><div class="feedback" id="feedback" role="status" aria-live="assertive" hidden></div>' +
      '<button class="primary-button question-continue" id="question-continue" type="button" hidden>Continua <span>继续</span></button></section>';
    var options = document.getElementById("options");
    question.options.forEach(function (option, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "option-button";
      button.dataset.index = String(index);
      button.innerHTML = '<span class="option-letter">' + LETTERS[index] + '</span><span class="option-text">' + escapeHtml(option) + '</span><span class="option-status" aria-hidden="true"></span>';
      button.addEventListener("click", function () { answerMultipleChoice(key, questions, question, index); });
      options.appendChild(button);
    });
    setNav(true, false);
  }

  function answerMultipleChoice(key, questions, question, selectedIndex) {
    var section = state.exercises[key];
    var isCorrect = selectedIndex === question.answer;
    var buttons = Array.prototype.slice.call(document.querySelectorAll(".option-button"));
    var feedback = document.getElementById("feedback");
    buttons.forEach(function (button, index) {
      button.disabled = true;
      if (index === question.answer) { button.classList.add("is-correct"); button.querySelector(".option-status").textContent = "✓"; }
      if (index === selectedIndex && !isCorrect) { button.classList.add("is-wrong"); button.querySelector(".option-status").textContent = "×"; }
    });
    if (section.mode === "main") {
      if (!Object.prototype.hasOwnProperty.call(section.firstCorrect, question.id)) {
        section.firstCorrect[question.id] = isCorrect;
        if (!isCorrect) section.wrong[question.id] = true;
      }
    } else if (isCorrect) section.corrected[question.id] = true;
    feedback.className = "feedback " + (isCorrect ? "correct" : "wrong");
    feedback.innerHTML = '<strong>' + (isCorrect ? "Corretto!（正确！）" : "Da rivedere（需要复习）") + '</strong><p>' + escapeHtml(question.explanation) + '</p>';
    feedback.hidden = false;
    var continueButton = document.getElementById("question-continue");
    continueButton.hidden = false;
    continueButton.addEventListener("click", function () { advanceExercise(key, questions); });
    save();
  }

  function advanceExercise(key, questions) {
    var section = state.exercises[key];
    if (section.mode === "correction") {
      section.correctionPos += 1;
      if (section.correctionPos >= section.correctionIds.length) { section.mode = "main"; section.finished = true; }
      render(); scrollTop(); return;
    }
    if (key === "part5" && section.index % 2 === 1) { renderTranslationRecap(section.index); return; }
    section.index += 1;
    if (section.index >= questions.length) section.finished = true;
    render(); scrollTop();
  }

  function renderTranslationRecap(lastIndex) {
    var group = Math.floor(lastIndex / 2) + 1;
    var pair = DATA.part5.slice(lastIndex - 1, lastIndex + 1);
    app.innerHTML = titleBlock("GRUPPO " + group, "Confronta le due frasi", "对比两句正确表达，观察词性变化。") +
      '<div class="translation-recap">' + pair.map(function (question) {
        var correct = question.options[question.answer];
        return '<article><p>' + question.prompt + '</p><strong>' + highlightRecap(correct) + '</strong></article>';
      }).join("") + '</div><button class="primary-button inline-continue" id="recap-continue" type="button">Continua <span>继续</span></button>';
    setNav(true, false);
    document.getElementById("recap-continue").addEventListener("click", function () {
      var section = state.exercises.part5;
      section.index += 1;
      if (section.index >= DATA.part5.length) section.finished = true;
      render(); scrollTop();
    });
  }

  function highlightRecap(sentence) {
    var replacements = {
      "importante": "adjective", "importanza": "name", "elegante": "adjective", "eleganza": "name",
      "responsabile": "adjective", "responsabilità": "name", "utile": "adjective", "utilità": "name",
      "si sviluppa": "verb", "rapidamente": "adverb", "sviluppo": "name", "rapido": "adjective",
      "rispettare": "verb", "rispetto": "name"
    };
    var output = escapeHtml(sentence);
    Object.keys(replacements).sort(function (a, b) { return b.length - a.length; }).forEach(function (term) {
      output = output.replace(term, '<span class="word ' + replacements[term] + '">' + term + '</span>');
    });
    return output;
  }

  function pendingCorrections(section) {
    return Object.keys(section.wrong).filter(function (id) { return !section.corrected[id]; });
  }

  function renderSectionSummary(key, questions, heading) {
    var section = state.exercises[key];
    var score = Object.keys(section.firstCorrect).filter(function (id) { return section.firstCorrect[id]; }).length;
    var pending = pendingCorrections(section);
    app.innerHTML = titleBlock("RISULTATO DELLA PARTE", heading, "本部分已完成。") +
      '<section class="score-card"><span>第一次作答成绩</span><strong>' + score + ' / ' + questions.length + '</strong><p>' + (pending.length ? "还有 " + pending.length + " 道题需要订正。正确形式才是最后需要记住的内容。" : "Ottimo lavoro!（做得非常棒！）本部分已全部订正。") + '</p></section>' +
      (pending.length ? '<button class="primary-button inline-continue" id="correct-mistakes" type="button">Correggi gli errori <span>订正错题</span></button>' : '');
    setNav(true, pending.length === 0, 'Continua <span>继续下一部分</span>');
    if (pending.length) document.getElementById("correct-mistakes").addEventListener("click", function () {
      section.mode = "correction"; section.correctionIds = pending; section.correctionPos = 0; section.finished = false; render(); scrollTop();
    });
  }

  function renderTargetWithInputs(question) {
    var chunks = question.target.split(/(\{\{\d+\}\})/g);
    return chunks.map(function (chunk) {
      var match = chunk.match(/^\{\{(\d+)\}\}$/);
      if (!match) return escapeHtml(chunk);
      var index = Number(match[1]);
      return '<span class="inline-input-wrap"><label class="sr-only" for="answer-' + index + '">空格 ' + (index + 1) + '</label><input id="answer-' + index + '" data-answer-index="' + index + '" autocomplete="off" autocapitalize="none" spellcheck="false"></span>';
    }).join("");
  }

  function renderFill() {
    var key = "part4";
    var questions = DATA.part4;
    var section = state.exercises[key];
    if (section.finished && section.mode === "main") { renderSectionSummary(key, questions, "Dalla parola alla frase"); return; }
    var question = currentQuestion(section, questions);
    var position = questionPosition(section, questions);
    app.innerHTML = titleBlock("PARTE 4", "Dalla parola alla frase", "根据原句完成第二个句子。注意：Enter 不会提交。") +
      '<section class="question-card"><div class="question-meta"><span>' + (position.correction ? "错题订正" : "TRASFORMA") + '</span><strong>' + position.current + ' / ' + position.total + '</strong></div>' +
      '<div class="source-sentence"><small>Frase di partenza</small><p>' + escapeHtml(question.source) + '</p></div>' +
      '<form id="fill-form"><p class="fill-sentence">' + renderTargetWithInputs(question) + '</p><button class="primary-button" type="submit">Controlla <span>检查答案</span></button></form>' +
      '<div class="feedback" id="feedback" role="status" aria-live="assertive" hidden></div><button class="primary-button question-continue" id="question-continue" type="button" hidden>Continua <span>继续</span></button></section>';
    document.getElementById("fill-form").addEventListener("submit", function (event) { event.preventDefault(); answerFill(question); });
    Array.prototype.forEach.call(document.querySelectorAll("input"), function (input) {
      input.addEventListener("keydown", function (event) { if (event.key === "Enter") event.preventDefault(); });
    });
    setNav(true, false);
  }

  function normalize(value) { return value.trim().toLocaleLowerCase("it-IT").replace(/\s+/g, " "); }

  function completedSentence(question) {
    return question.answers.reduce(function (sentence, answer, index) { return sentence.replace("{{" + index + "}}", answer); }, question.target);
  }

  function answerFill(question) {
    var section = state.exercises.part4;
    var inputs = Array.prototype.slice.call(document.querySelectorAll("[data-answer-index]"));
    var values = inputs.map(function (input) { return normalize(input.value); });
    var isCorrect = question.answers.every(function (answer, index) { return values[index] === normalize(answer); });
    inputs.forEach(function (input, index) { input.disabled = true; input.classList.add(values[index] === normalize(question.answers[index]) ? "is-correct" : "is-wrong"); });
    if (section.mode === "main" && !Object.prototype.hasOwnProperty.call(section.firstCorrect, question.id)) {
      section.firstCorrect[question.id] = isCorrect;
      if (!isCorrect) section.wrong[question.id] = true;
    }
    else if (isCorrect) section.corrected[question.id] = true;
    var feedback = document.getElementById("feedback");
    feedback.className = "feedback " + (isCorrect ? "correct" : "wrong");
    feedback.innerHTML = '<strong>' + (isCorrect ? "Corretto!（正确！）" : "Da rivedere（需要复习）") + '</strong><p class="correct-sentence">' + escapeHtml(completedSentence(question)) + '</p><p>' + escapeHtml(question.translation) + '</p>' +
      (question.relation ? '<div class="mini-relations"><span><b class="verb">si sviluppa</b> + <b class="adverb">rapidamente</b></span><span><b class="name">sviluppo</b> + <b class="adjective">rapido</b></span></div>' : "");
    feedback.hidden = false;
    document.querySelector("#fill-form button").hidden = true;
    var continueButton = document.getElementById("question-continue");
    continueButton.hidden = false;
    continueButton.addEventListener("click", function () { advanceExercise("part4", DATA.part4); });
    save();
  }

  function renderCompletion() {
    app.innerHTML = '<section class="completion"><div class="completion-icon" aria-hidden="true">✓</div><p class="part-label">LEZIONE COMPLETATA</p><h1 id="page-title">Complimenti! 🎉</h1><p class="completion-it">Hai completato la lezione!</p><p>你已经完成了今天的学习！</p>' +
      '<div class="now-you-know"><h2>Ora sai...</h2><ul><li>Riconoscere alcune famiglie di parole.</li><li>Distinguere nomi, aggettivi e verbi.</li><li>Scegliere la parola giusta nel contesto giusto.</li></ul></div>' +
      '<div class="remember"><h2>Da ricordare!</h2><p>中文和意大利语并不是一个词对应一个词。</p><strong>Mi serve un nome, un aggettivo o un verbo?</strong><span>我需要的是名词、形容词，还是动词？</span><p><b>Non basta conoscere le parole, bisogna anche saperle usare.</b><br>仅仅认识单词是不够的，还要学会如何使用它们。</p></div>' +
      '<div class="screenshot-note"><strong>Fai uno screenshot di questa pagina.</strong><span>完成练习后，请截图本页面进行打卡。无需提交分数。</span></div></section>';
    setNav(true, false);
  }

  function goNextStep() {
    if (state.step < STEP_NAMES.length - 1) { state.step += 1; render(); scrollTop(); }
  }

  function goBackStep() {
    if (state.step > 0) { state.step -= 1; render(); scrollTop(); }
  }

  backButton.addEventListener("click", goBackStep);
  nextButton.addEventListener("click", goNextStep);
  document.getElementById("home-button").addEventListener("click", scrollTop);
  restartButton.addEventListener("click", function () { restartDialog.hidden = false; document.getElementById("cancel-restart").focus(); });
  document.getElementById("cancel-restart").addEventListener("click", function () { restartDialog.hidden = true; restartButton.focus(); });
  document.getElementById("confirm-restart").addEventListener("click", function () { state = defaultState(); localStorage.removeItem(STORAGE_KEY); restartDialog.hidden = true; render(); scrollTop(); });
  restartDialog.addEventListener("click", function (event) { if (event.target === restartDialog) { restartDialog.hidden = true; restartButton.focus(); } });

  render();
}());
