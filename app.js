const $ = id => document.getElementById(id);
const KEY = "fll-projects", DRAFT = "fll-draft";
let projects = basa(KEY, []), current = null;

function basa(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } }
function sulat(k, v) {
  try { localStorage.setItem(k, JSON.stringify(v)); return true; }
  catch { sabihin("Hindi ma-save sa browser. Mag-download ng JSON backup."); return false; }
}
function sabihin(t) { $("status").textContent = t; clearTimeout(sabihin.t); sabihin.t = setTimeout(() => $("status").textContent = "", 4000); }
function el(tag, text, parent) { const e = document.createElement(tag); if (text) e.textContent = text; if (parent) parent.append(e); return e; }
function pindot(text, fn, parent) { const b = el("button", text, parent); b.onclick = fn; return b; }
function tab(id) {
  document.querySelectorAll("section").forEach(s => s.classList.toggle("on", s.id === id));
  document.querySelectorAll("nav button").forEach(b => b.classList.toggle("on", b.dataset.tab === id));
  if (id === "library") library();
}
async function kopya(text) {
  try { await navigator.clipboard.writeText(text); }
  catch { const t = el("textarea", "", document.body); t.value = text; t.select(); const ok = document.execCommand("copy"); t.remove(); if (!ok) return sabihin("Hindi nakopya. Piliin at kopyahin nang mano-mano."); }
  sabihin("Nakopya na!");
}

// Binubuo ang mga teksto
const itsura = (p, s) => p.characters.filter(c => (s.characters || []).includes(c.name)).map(c => `${c.name}: ${c.description}`).join(". ");
const imahe = (p, s) => `${s.imagePrompt}. Characters (keep identical): ${itsura(p, s) || "none"}. ${STYLE}. No text in image.`;
const video = (p, s) => `${s.videoPrompt}. Keep the same face, hair, clothing and age as the input image. ${STYLE}.`;
const narasyon = p => p.scenes.map(s => s.narration).join("\n\n");
const lahat = (p, fn) => p.scenes.map((s, i) => `Eksena ${i + 1}:\n${fn(p, s)}`).join("\n\n");
const txt = p => `${p.title}\nAral: ${p.aral}\nHook: ${p.hook}\n\nKUWENTO\n${p.story}\n\nWAKAS\n${p.ending}\n\nMGA TAUHAN\n${p.characters.map(c => c.name + ": " + c.description).join("\n")}\n\nNARASYON\n${narasyon(p)}\n\nMGA EKSENA\n${p.scenes.map((s, i) => `Eksena ${i + 1} (${s.duration}s): ${s.narration}`).join("\n")}\n\nIMAGE PROMPTS\n${lahat(p, imahe)}\n\nVIDEO PROMPTS\n${lahat(p, video)}\n`;

function suriin(o) {
  const str = v => typeof v === "string";
  if (!o || !str(o.title) || !Array.isArray(o.characters) || !Array.isArray(o.scenes) || !o.scenes.length ||
      !o.characters.every(c => c && str(c.name)) || !o.scenes.every(s => s && str(s.narration))) throw Error();
  return o;
}
function idagdag(o) {
  const p = { ...suriin(o), id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6) };
  projects.unshift(p); sulat(KEY, projects); buksan(p);
}
function babala(p) {
  const total = p.scenes.reduce((a, s) => a + Number(s.duration || 0), 0), w = [];
  if (p.scenes.length < 6 || p.scenes.length > 8) w.push(`${p.scenes.length} ang eksena (dapat 6–8).`);
  if (total < 30 || total > 60) w.push(`${total} segundo ang kabuuan (dapat 30–60).`);
  p.scenes.forEach((s, i) => { if (s.narration.split(/\s+/).length > s.duration * 2.5) w.push(`Masyadong mahaba ang narasyon sa eksena ${i + 1}.`); });
  return w.join(" ");
}
function download(p, ext) {
  const a = el("a"); const data = ext === "json" ? JSON.stringify(p, null, 2) : txt(p);
  a.href = URL.createObjectURL(new Blob([data], { type: "text/plain;charset=utf-8" }));
  a.download = (p.title.replace(/[^\p{L}\p{N}]+/gu, "-") || "kuwento") + "." + ext; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function buksan(p, edit) {
  current = p; const t = $("tools"), box = $("laman"); t.textContent = box.textContent = ""; tab("proyekto");
  pindot(edit ? "Tapos na" : "I-edit", () => buksan(p, !edit), t);
  if (edit) {
    el("p", "Awtomatikong nase-save ang bawat pagbabago.", box);
    const field = (label, obj, key, type) => {
      const l = el("label", label, box), i = el(type ? "input" : "textarea", "", l);
      if (type) i.type = type;
      i.value = obj[key] || "";
      i.oninput = () => { obj[key] = type ? Number(i.value) : i.value; if (sulat(KEY, projects)) sabihin("Na-save."); };
    };
    [["Pamagat", "title"], ["Aral", "aral"], ["Hook", "hook"], ["Kuwento", "story"], ["Wakas", "ending"]].forEach(([l, k]) => field(l, p, k));
    p.characters.forEach(c => field("Itsura ni " + c.name, c, "description"));
    p.scenes.forEach((s, i) => {
      el("h2", "Eksena " + (i + 1), box);
      field("Segundo", s, "duration", "number"); field("Narasyon", s, "narration");
      field("Image prompt", s, "imagePrompt"); field("Video prompt", s, "videoPrompt");
    });
    return;
  }
  pindot("Kopyahin lahat ng prompt", () => kopya("IMAGE PROMPTS\n" + lahat(p, imahe) + "\n\nVIDEO PROMPTS\n" + lahat(p, video)), t);
  pindot("Kopyahin ang buong proyekto", () => kopya(txt(p)), t);
  pindot("I-download ang TXT", () => download(p, "txt"), t);
  pindot("I-download ang JSON", () => download(p, "json"), t);
  const w = babala(p); if (w) el("p", "Paalala: " + w, box).className = "babala";
  el("h2", p.title, box);
  el("pre", `Aral: ${p.aral}\n\nHook: ${p.hook}\n\n${p.story}\n\nWakas: ${p.ending}`, box);
  el("h2", "Buong narasyon", box); el("pre", narasyon(p), box); pindot("Kopyahin ang narasyon", () => kopya(narasyon(p)), box);
  el("h2", "Mga tauhan", box); el("pre", p.characters.map(c => c.name + ": " + c.description).join("\n\n"), box);
  p.scenes.forEach((s, i) => {
    const d = el("div", "", box); d.className = "scene";
    el("h2", `Eksena ${i + 1} (${s.duration} segundo)`, d); el("p", s.narration, d);
    el("pre", "Image prompt:\n" + imahe(p, s), d); pindot("Kopyahin ang image prompt", () => kopya(imahe(p, s)), d);
    el("pre", "Video prompt:\n" + video(p, s), d); pindot("Kopyahin ang video prompt", () => kopya(video(p, s)), d);
  });
  el("p", "Teksto lang ang ginagawa ng app na ito. Wala pang larawan o video na nagagawa rito.", box);
}
function library() {
  const u = $("listahan"); u.textContent = "";
  if (!projects.length) el("li", "Wala pang kuwento. Pumunta sa Gumawa.", u);
  projects.forEach(p => {
    const li = el("li", "", u); el("h2", p.title, li);
    pindot("Buksan", () => buksan(p), li); pindot("I-edit", () => buksan(p, true), li);
    pindot("Burahin", () => { if (confirm(`Burahin ang "${p.title}"?`)) { projects = projects.filter(x => x !== p); sulat(KEY, projects); library(); } }, li);
  });
}

document.querySelectorAll("nav button").forEach(b => b.onclick = () => tab(b.dataset.tab));
const draft = basa(DRAFT, {});
["aral", "haba", "request", "sagot"].forEach(id => {
  if (draft[id]) $(id).value = draft[id];
  $(id).oninput = () => { draft[id] = $(id).value; sulat(DRAFT, draft); };
});
$("gawinRequest").onclick = () => {
  const aral = $("aral").value.trim(), haba = Number($("haba").value);
  if (!aral || haba < 30 || haba > 60) return sabihin("Maglagay ng aral at haba na 30–60.");
  draft.request = $("request").value = gawinPrompt(aral, haba, projects.slice(0, 20).map(p => `${p.title} (${p.aral})`));
  draft.aral = aral; sulat(DRAFT, draft);
};
$("kopyaRequest").onclick = () => $("request").value ? kopya($("request").value) : sabihin("Gawin muna ang request.");
$("buuin").onclick = () => {
  const s = $("sagot").value;
  try { idagdag(JSON.parse(s.slice(s.indexOf("{"), s.lastIndexOf("}") + 1))); }
  catch { sabihin("Hindi mabasa ang sagot. Hilingin sa AI: \"Reply with valid JSON only.\""); }
};
$("halimbawa").onclick = () => idagdag(structuredClone(SAMPLE));
$("load").onchange = async e => {
  try { idagdag(JSON.parse(await e.target.files[0].text())); }
  catch { sabihin("Hindi ito wastong JSON backup."); }
  e.target.value = "";
};
tab("gawa");
