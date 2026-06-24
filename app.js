// ─────────────────────────────────────────────
// Hilfsfunktionen
// ─────────────────────────────────────────────

function zufall(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function zufallAndersAls(arr, ausschluss) {
  const gefiltert = arr.filter(x => x !== ausschluss);
  return zufall(gefiltert);
}

function normalisieren(s) {
  return s.trim().replace(/[.!?]+$/, "").toLowerCase();
}

function satzErstellen(pronomen, verb, zeitform) {
  const form = verb.konjugation[zeitform][pronomen.key];
  const p    = pronomen.varianten[0];
  return p.charAt(0).toUpperCase() + p.slice(1) + " " + form + ".";
}

function gueltigenSaetze(pronomen, verb, zeitform) {
  const form = verb.konjugation[zeitform][pronomen.key];
  return pronomen.varianten.map(p => `${p} ${form}`);
}

// ─────────────────────────────────────────────
// Routing
// ─────────────────────────────────────────────

function zeigeView(id) {
  document.querySelectorAll(".view").forEach(v => v.classList.add("versteckt"));
  document.getElementById(id).classList.remove("versteckt");
}

// ─────────────────────────────────────────────
// Übung 1 – Formen bestimmen
// ─────────────────────────────────────────────

const u1 = { aufgabe: null, punkte: { r: 0, g: 0 } };

function u1NeueAufgabe() {
  u1.aufgabe = {
    verb:     zufall(VERBEN),
    pronomen: zufall(PRONOMEN),
    zeitform: zufall(ZEITFORMEN),
  };
  const { verb, pronomen, zeitform } = u1.aufgabe;

  document.getElementById("u1-satz").textContent      = satzErstellen(pronomen, verb, zeitform);
  document.getElementById("u1-person").value          = "";
  document.getElementById("u1-zeitform").value        = "";
  document.getElementById("u1-grundform").value       = "";
  document.getElementById("u1-feedback").className    = "feedback versteckt";
  document.getElementById("u1-feedback").innerHTML    = "";
  document.getElementById("u1-weiter").classList.add("versteckt");
  document.getElementById("u1-pruefen").disabled      = false;
  document.getElementById("u1-person").focus();
}

function u1Pruefen() {
  const personWahl    = document.getElementById("u1-person").value;
  const zeitformWahl  = document.getElementById("u1-zeitform").value;
  const grundformWahl = document.getElementById("u1-grundform").value.trim().toLowerCase();
  if (!personWahl || !zeitformWahl || !grundformWahl) return;

  const { verb, pronomen, zeitform } = u1.aufgabe;
  const personRichtig    = personWahl   === pronomen.key;
  const zeitformRichtig  = zeitformWahl === zeitform;
  const grundformRichtig = grundformWahl === verb.infinitiv.toLowerCase();
  const istRichtig = personRichtig && zeitformRichtig && grundformRichtig;

  u1.punkte.g++;
  if (istRichtig) u1.punkte.r++;

  const fb = document.getElementById("u1-feedback");
  fb.className = "feedback " + (istRichtig ? "richtig" : "falsch");
  if (istRichtig) {
    fb.textContent = "✓ Richtig!";
  } else {
    const fehler = [];
    if (!personRichtig)    fehler.push(`Personalform: <strong>${pronomen.key}</strong>`);
    if (!zeitformRichtig)  fehler.push(`Zeitform: <strong>${zeitform}</strong>`);
    if (!grundformRichtig) fehler.push(`Grundform: <strong>${verb.infinitiv}</strong>`);
    fb.innerHTML = "✗ Falsch — " + fehler.join(" · ");
  }

  document.getElementById("u1-pruefen").disabled = true;
  document.getElementById("u1-weiter").classList.remove("versteckt");
  document.getElementById("u1-punkte").textContent = `${u1.punkte.r} / ${u1.punkte.g} richtig`;
}

// ─────────────────────────────────────────────
// Übung 2 – Satz schreiben
// ─────────────────────────────────────────────

const u2 = { aufgabe: null, punkte: { r: 0, g: 0 } };

function u2NeueAufgabe() {
  u2.aufgabe = {
    verb:     zufall(VERBEN),
    pronomen: zufall(PRONOMEN),
    zeitform: zufall(ZEITFORMEN),
  };
  const { verb, pronomen, zeitform } = u2.aufgabe;

  document.getElementById("u2-chip-person").textContent   = pronomen.display;
  document.getElementById("u2-chip-zeitform").textContent = zeitform;
  document.getElementById("u2-chip-verb").textContent     = verb.infinitiv;

  const eingabe = document.getElementById("u2-eingabe");
  eingabe.value = "";
  document.getElementById("u2-feedback").className = "feedback versteckt";
  document.getElementById("u2-feedback").innerHTML = "";
  document.getElementById("u2-weiter").classList.add("versteckt");
  document.getElementById("u2-pruefen").disabled = false;
  eingabe.focus();
}

function u2Pruefen() {
  const eingabe = document.getElementById("u2-eingabe").value;
  if (!eingabe.trim()) return;

  const { verb, pronomen, zeitform } = u2.aufgabe;
  const istRichtig = gueltigenSaetze(pronomen, verb, zeitform)
    .some(a => normalisieren(a) === normalisieren(eingabe));

  u2.punkte.g++;
  if (istRichtig) u2.punkte.r++;

  const fb = document.getElementById("u2-feedback");
  fb.className = "feedback " + (istRichtig ? "richtig" : "falsch");
  if (istRichtig) {
    fb.textContent = "✓ Richtig!";
  } else {
    fb.innerHTML = `✗ Falsch — Richtige Antwort: <strong>${satzErstellen(pronomen, verb, zeitform)}</strong>`;
  }

  document.getElementById("u2-pruefen").disabled = true;
  document.getElementById("u2-weiter").classList.remove("versteckt");
  document.getElementById("u2-punkte").textContent = `${u2.punkte.r} / ${u2.punkte.g} richtig`;
}

// ─────────────────────────────────────────────
// Übung 3 – Formen jonglieren
// ─────────────────────────────────────────────

const u3 = { aufgabe: null, punkte: { r: 0, g: 0 } };

function u3NeueAufgabe() {
  const verb     = zufall(VERBEN);
  const pronomen = zufall(PRONOMEN);
  const zeitform = zufall(ZEITFORMEN);

  // Eine Collection zufällig wählen und ändern
  const typ = zufall(["person", "zeitform", "verb"]);
  let altWert, neuWert, neuPronomen, neuZeitform, neuVerb;

  if (typ === "person") {
    neuPronomen = zufallAndersAls(PRONOMEN, pronomen);
    altWert     = pronomen.display;
    neuWert     = neuPronomen.display;
  } else if (typ === "zeitform") {
    neuZeitform = zufallAndersAls(ZEITFORMEN, zeitform);
    altWert     = zeitform;
    neuWert     = neuZeitform;
  } else {
    neuVerb = zufallAndersAls(VERBEN, verb);
    altWert = verb.infinitiv;
    neuWert = neuVerb.infinitiv;
  }

  u3.aufgabe = { verb, pronomen, zeitform, typ, neuPronomen, neuZeitform, neuVerb };

  document.getElementById("u3-satz").textContent = satzErstellen(pronomen, verb, zeitform);

  const chipKlasse = typ === "person" ? "chip-person"
                   : typ === "zeitform" ? "chip-zeitform"
                   : "chip-verb";
  const chipAlt = document.getElementById("u3-chip-alt");
  const chipNeu = document.getElementById("u3-chip-neu");
  chipAlt.className = `chip ${chipKlasse}`;
  chipNeu.className = `chip ${chipKlasse}`;
  chipAlt.textContent = altWert;
  chipNeu.textContent = neuWert;

  const eingabe = document.getElementById("u3-eingabe");
  eingabe.value = "";
  document.getElementById("u3-feedback").className = "feedback versteckt";
  document.getElementById("u3-feedback").innerHTML = "";
  document.getElementById("u3-weiter").classList.add("versteckt");
  document.getElementById("u3-pruefen").disabled = false;
  eingabe.focus();
}

function u3RichtigeKombination() {
  const { verb, pronomen, zeitform, typ, neuPronomen, neuZeitform, neuVerb } = u3.aufgabe;
  if (typ === "person")   return { p: neuPronomen, v: verb,    z: zeitform    };
  if (typ === "zeitform") return { p: pronomen,    v: verb,    z: neuZeitform };
  /*  typ === "verb"   */ return { p: pronomen,    v: neuVerb, z: zeitform    };
}

function u3Pruefen() {
  const eingabe = document.getElementById("u3-eingabe").value;
  if (!eingabe.trim()) return;

  const { p, v, z } = u3RichtigeKombination();
  const istRichtig = gueltigenSaetze(p, v, z)
    .some(a => normalisieren(a) === normalisieren(eingabe));

  u3.punkte.g++;
  if (istRichtig) u3.punkte.r++;

  const fb = document.getElementById("u3-feedback");
  fb.className = "feedback " + (istRichtig ? "richtig" : "falsch");
  if (istRichtig) {
    fb.textContent = "✓ Richtig!";
  } else {
    fb.innerHTML = `✗ Falsch — Richtige Antwort: <strong>${satzErstellen(p, v, z)}</strong>`;
  }

  document.getElementById("u3-pruefen").disabled = true;
  document.getElementById("u3-weiter").classList.remove("versteckt");
  document.getElementById("u3-punkte").textContent = `${u3.punkte.r} / ${u3.punkte.g} richtig`;
}

// ─────────────────────────────────────────────
// Init
// ─────────────────────────────────────────────

document.addEventListener("DOMContentLoaded", () => {

  // Navigation (Homepage-Karten + Zurück-Buttons)
  document.querySelectorAll("[data-view]").forEach(el => {
    el.addEventListener("click", () => {
      const ziel = el.dataset.view;
      zeigeView(ziel);
      if (ziel === "view-u1") u1NeueAufgabe();
      if (ziel === "view-u2") u2NeueAufgabe();
      if (ziel === "view-u3") u3NeueAufgabe();
    });
  });

  // Übung 1
  document.getElementById("u1-pruefen").addEventListener("click", u1Pruefen);
  document.getElementById("u1-weiter").addEventListener("click", u1NeueAufgabe);
  document.getElementById("u1-grundform").addEventListener("keydown", e => {
    if (e.key !== "Enter") return;
    if (!document.getElementById("u1-pruefen").disabled) u1Pruefen();
    else u1NeueAufgabe();
  });

  // Übung 2
  document.getElementById("u2-pruefen").addEventListener("click", u2Pruefen);
  document.getElementById("u2-weiter").addEventListener("click", u2NeueAufgabe);
  document.getElementById("u2-eingabe").addEventListener("keydown", e => {
    if (e.key !== "Enter") return;
    if (!document.getElementById("u2-pruefen").disabled) u2Pruefen();
    else u2NeueAufgabe();
  });

  // Übung 3
  document.getElementById("u3-pruefen").addEventListener("click", u3Pruefen);
  document.getElementById("u3-weiter").addEventListener("click", u3NeueAufgabe);
  document.getElementById("u3-eingabe").addEventListener("keydown", e => {
    if (e.key !== "Enter") return;
    if (!document.getElementById("u3-pruefen").disabled) u3Pruefen();
    else u3NeueAufgabe();
  });
});
