"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const data = require("../exercise-data.js");

test("contains all 62 listed exercises in the requested four sections", () => {
  assert.deepEqual(
    [data.part2.length, data.part3.length, data.part4.length, data.part5.length],
    [20, 20, 10, 12]
  );
  assert.equal(data.part2.length + data.part3.length + data.part4.length + data.part5.length, 62);
});

test("every multiple-choice item has three unique options and one valid answer", () => {
  [...data.part2, ...data.part3, ...data.part5].forEach((question) => {
    assert.equal(question.options.length, 3, question.id);
    assert.equal(new Set(question.options).size, 3, question.id);
    assert.ok(Number.isInteger(question.answer), question.id);
    assert.ok(question.answer >= 0 && question.answer < 3, question.id);
    assert.ok(question.explanation.includes(question.options[question.answer]), question.id);
  });
});

test("Part 2 answer sequence exactly matches the teacher's key", () => {
  const expected = [
    "importanza", "eleganza", "intelligenza", "ignoranza", "differenza", "presenza",
    "conoscenza", "lavaggio", "lettura", "scrittura", "mangiabile", "riciclabile",
    "leggibile", "attivabile", "fattibile", "responsabilità", "utilità", "possibilità",
    "funzionalità", "difficoltà"
  ];
  assert.deepEqual(data.part2.map((q) => q.options[q.answer]), expected);
});

test("Part 3 answer sequence exactly matches the teacher's key", () => {
  const expected = [
    "importante", "importanza", "responsabile", "responsabilità", "riciclabili", "sviluppo",
    "rispettare", "consapevole", "utile", "utilità", "conoscenza", "conoscere", "culturali",
    "culture", "fattibile", "possibilità", "eleganza", "pazienza", "usano", "uso"
  ];
  assert.deepEqual(data.part3.map((q) => q.options[q.answer]), expected);
});

test("Part 4 has the exact expected answers, including the two-blank item", () => {
  assert.deepEqual(data.part4.map((q) => q.answers), [
    ["importanza"], ["eleganza"], ["responsabilità"], ["utilità"],
    ["sviluppo", "rapido"], ["conoscenza"], ["possibilità"], ["uso"], ["diversità"], ["rispetto"]
  ]);
  data.part4.forEach((question) => {
    question.answers.forEach((_, index) => assert.match(question.target, new RegExp(`\\{\\{${index}\\}\\}`), question.id));
    assert.ok(question.translation.length > 0, question.id);
  });
});

test("Part 5 contains six consecutive two-question groups", () => {
  assert.deepEqual(data.part5.map((q) => q.group), [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6]);
  const correct = data.part5.map((q) => q.options[q.answer]);
  assert.deepEqual(correct, [
    "Lo studio è molto importante.",
    "L'insegnante sottolinea l'importanza dello studio.",
    "Quella signora è molto elegante.",
    "Ammiro l'eleganza di quella signora.",
    "Haohao è un'insegnante responsabile.",
    "Haohao ha molte responsabilità.",
    "Il cellulare è molto utile.",
    "Non possiamo negare l'utilità del cellulare.",
    "La tecnologia si sviluppa rapidamente.",
    "Lo sviluppo della tecnologia è rapido.",
    "Dobbiamo rispettare la natura.",
    "Il rispetto della natura è importante."
  ]);
});

test("all four family tables contain ten rows and noun articles", () => {
  assert.equal(data.familyGroups.length, 4);
  data.familyGroups.forEach((group) => assert.equal(group.rows.length, 10));
  data.familyGroups.filter((_, index) => index !== 1).forEach((group) => {
    group.rows.forEach((row) => assert.match(row[1], /^(?:(?:il|lo|la) |l')/));
  });
});
