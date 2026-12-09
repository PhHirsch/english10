/* Gemeinsame Helfer für den Passive Path (Schritte 0–3) und Operation Chai. */
(function () {
  const BE = ["am", "is", "are", "was", "were"];
  const nm = s => (" " + String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.!?,]/g, " ").replace(/\s+/g, " ").trim() + " ").replace(/ won't /g, " will not ").replace(/ (\w+)n't /g, " $1 not ").trim();
  /* Tipp für eine Passiv-Lücke: zuerst be-Form, dann Zeit, dann Einzahl/Mehrzahl, dann not, dann 3. Form */
  function phint(right, val, pp) {
    const r = nm(String(right).split("|")[0]).split(" "), v = nm(val).split(" ");
    const rb = r[0], vb = v[0], neg = r[1] === "not";
    if (BE.indexOf(vb) < 0) return "Passive = form of <b>be</b> + 3rd form. – Passiv: Form von be + 3. Form.";
    if (vb !== rb) {
      const past = x => x === "was" || x === "were";
      if (past(vb) !== past(rb)) return past(rb) ? "It happened in the past → <b>was / were</b> + 3rd form. – Vergangenheit → was/were." : "This happens regularly / now → <b>is / are</b> + 3rd form. – Gegenwart → is/are.";
      return "Singular or plural? one thing → <b>is / was</b> · more things → <b>are / were</b>. – Einzahl oder Mehrzahl?";
    }
    if (neg && v[1] !== "not") return "Don't forget <b>not</b>. – Verneinung nicht vergessen.";
    if (!neg && v[1] === "not") return "This sentence is not negative. – Hier ist keine Verneinung.";
    return "Check the 3rd form" + (pp ? `: <b>${pp}</b>` : "") + ". – Prüfe die 3. Form des Verbs.";
  }
  window.PK = {
    nm: nm, phint: phint,
    /* Auswahl: erste Option ist richtig (wird gemischt angezeigt) */
    C: (q, opts, hint, extra) => Object.assign({ t: "choice", q: q, opts: opts, a: opts[0], hint: hint }, extra || {}),
    /* Lücke mit Passiv-Tipp; v = Verb(en) in Klammern, a = Lösungen, pp = Hinweis auf die 3. Form */
    FP: (q, v, a, pp, qDe, extra) => Object.assign({ t: "fill", q: q, v: v, a: a, qDe: qDe, w: 170, check: (g, i) => phint(a[i], g, pp && pp[i]) }, extra || {}),
    /* 3. Form eintippen */
    PP: (verb, a, hint, extra) => Object.assign({ t: "type", q: `<b style="font-size:28px">${verb}</b> → 3rd form?`, qDe: "Schreibe die 3. Form (Partizip).", a: a, hint: hint, ph: "3rd form" }, extra || {}),
    ER: (words, bad, fix, opts, hint) => ({ t: "error", task: "Tap the wrong word and correct it.", taskDe: "Tippe das falsche Wort an und verbessere es.", words: words, bad: bad, fix: fix, opts: opts, hint: hint }),
    O: (words, de) => ({ t: "order", task: "Put the words in the right order.", taskDe: de, words: words, a: words.join(" ") }),
    who: (face, name, text) => `<div class="who"><div class="face">${face}</div><div><b class="n">${name}</b>${text}</div></div>`
  };
})();
