// Reprend de l'app, en anglais, le programme et un dialogue par langue pour les pages /learn-*/.
//   node scripts/sync-courses.mjs ../italiano-passo-passo   → courses-en.json
import { readFileSync, writeFileSync } from "node:fs";
import { GUIDES } from "../guides.mjs";
const app = process.argv[2] || "../italiano-passo-passo";
const SAMPLE = { it: "it-u00-l3", es: "es-u04-l3", fr: "fr-u04-l3", de: "de-u03-l2", he: "he-u01-l1" };
const out = {};
for (const [l, id] of Object.entries(SAMPLE)) {
  const dir = l === "fr" ? `${app}/content/fr` : `${app}/content/${l}/i18n/en`; // le cours de français est écrit en anglais
  const plan = JSON.parse(JSON.parse(readFileSync(`${dir}/course.json`, "utf8")).plan);
  const doc = JSON.parse(readFileSync(l === "fr" ? `${dir}/lessons/${id}.json` : `${dir}/${id}.json`, "utf8"));
  const les = JSON.parse(doc.json);
  out[l] = {
    lessons: plan.levels.flatMap((x) => x.units.flatMap((u) => u.lessons)).length,
    levels: plan.levels.map((x) => ({ t: x.t, cecr: x.cecr, goal: x.goal, units: x.units.map((u) => ({ t: u.t, goal: u.goal })) })),
    sample: { title: doc.title, dlg: les.dlg, vocab: les.vocab.slice(0, 8) },
  };
}
writeFileSync(new URL("../courses-en.json", import.meta.url), JSON.stringify(out, null, 1) + "\n");
for (const l in out) console.log(l, out[l].lessons, "leçons,", out[l].sample.dlg.length, "répliques");

// Dialogue et vocabulaire des guides (guides.mjs, champ lesson).
const G = {};
for (const g of GUIDES) if (g.lesson) {
  const l = g.lesson.slice(0, 2), p = l === "fr" ? `${app}/content/fr/lessons/${g.lesson}.json` : `${app}/content/${l}/i18n/en/${g.lesson}.json`;
  const d = JSON.parse(readFileSync(p, "utf8")), j = JSON.parse(d.json); G[g.lesson] = { dlg: j.dlg, vocab: j.vocab };
}
writeFileSync(new URL("../guides-lessons.json", import.meta.url), JSON.stringify(G, null, 1) + "\n");
console.log(Object.keys(G).length, "leçons pour les guides");
