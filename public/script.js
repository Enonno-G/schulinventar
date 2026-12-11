// Das einzige JavaScript, das im Browser läuft. Alles andere erledigt der Server.

// Löschen und andere nicht umkehrbare Aktionen müssen bestätigt werden (Pflichtenheft Kap. 5).
// Jedes Formular mit data-bestaetigen="Frage?" fragt vor dem Absenden nach.
document.addEventListener('submit', (ereignis) => {
  const frage = ereignis.target.dataset.bestaetigen;
  if (frage && !window.confirm(frage)) {
    ereignis.preventDefault(); // „Abbrechen“ geklickt: Formular nicht abschicken
  }
});

// Was länger dauert (z. B. der erste SAP-Import mit tausenden Anlagen): Ein Knopf mit data-warten="Text" zeigt nach
// dem Absenden diesen Text und ist gesperrt. So startet niemand dasselbe zweimal.
document.addEventListener('submit', (ereignis) => {
  const knopf = ereignis.submitter;
  if (ereignis.defaultPrevented || !knopf || !knopf.dataset.warten) return;
  // Erst kurz danach sperren: Ein gesperrter Knopf würde sonst nicht mit dem Formular mitgeschickt
  setTimeout(() => {
    knopf.disabled = true;
    knopf.textContent = knopf.dataset.warten;
  });
});
