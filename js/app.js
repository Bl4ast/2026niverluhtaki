const $ = id => document.getElementById(id);
const mesa = $("mesa"), escala = $("escala"), livro = $("livro");
const W = 460, H = 640;
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const tag = (nome, classe, v) => v ? `<${nome} class="${classe}">${esc(v)}</${nome}>` : "";
const img = (m, alt, extra = "") => ehVideo(m) ? player(m, alt) : `<img src="${esc(origem(m))}" alt="${esc(alt)}" draggable="false" ${extra}>`;
const svg = (classe, caixa, d, extra = "") => `<svg class="${classe}" viewBox="${caixa}" ${extra} aria-hidden="true"><path d="${d}"/></svg>`;
const medir = `onload="this.parentNode.style.setProperty('--r',this.naturalWidth/this.naturalHeight)"`;
const traco = svg("traco", "0 0 100 100", "M1 2C30 0 68 3 99 1C100 35 98 70 99 98C65 100 34 97 2 99C0 66 3 33 1 2M3 0C2 30 1 60 2 96", 'preserveAspectRatio="none"');
const figura = (src, legenda) => `<figure><div class="quadro"><div class="moldura">${img(src, legenda, medir)}${traco}</div></div>${tag("figcaption", "", legenda)}</figure>`;

const desenhos = {
  asa: "M8 40C18 38 24 30 30 22C36 14 46 10 55 8C52 14 48 17 42 19C47 19 51 18 54 17C50 23 45 26 38 27C42 28 46 28 48 27C44 33 37 36 30 35C32 37 35 38 37 37C30 44 18 45 8 40ZM12 39C20 35 26 30 31 24",
  caduceu: "M30 11V56M30 11a3 3 0 1 1 .1 0M30 19C42 22 40 30 30 32S20 42 30 44S35 50 31 52M30 19C18 22 20 30 30 32S40 42 30 44S25 50 29 52M28 16C20 6 12 9 5 7C10 14 18 18 28 18M32 16C40 6 48 9 55 7C50 14 42 18 32 18",
  pena: "M8 56C20 42 30 24 52 6C56 22 46 40 22 44M18 46C28 34 38 22 50 10M30 31L27 22M37 23L35 15M27 35L39 34M36 26L47 24",
  lira: "M18 48C4 38 10 24 14 16C16 8 9 6 8 10M42 48C56 38 50 24 46 16C44 8 51 6 52 10M18 48H42M13 18H47M24 18V48M30 18V48M36 18V48M24 48L20 55M36 48L40 55",
  vento: "M4 22H36C46 22 46 10 38 12M10 32H48C58 32 56 46 47 43M2 42H28",
  morcego: "M30 24L27 18V25C24 27 23 30 24 33C19 28 12 30 10 36C9 30 6 27 2 27C8 16 18 16 27 25M30 24L33 18V25C36 27 37 30 36 33C41 28 48 30 50 36C51 30 54 27 58 27C52 16 42 16 33 25M24 33Q27 39 30 42Q33 39 36 33",
  mascara: "M4 25C12 18 24 22 30 27C36 22 48 18 56 25C54 38 44 42 36 36Q30 31 24 36C16 42 6 38 4 25ZM12 28Q19 24 25 31Q17 34 12 28ZM48 28Q41 24 35 31Q43 34 48 28Z",
  arpeu: "M3 57C20 52 22 40 38 24L50 12M41 21C34 16 36 7 44 5M46 17C52 24 60 19 58 10M50 12L56 6M35 27l5 5",
  halo: "M8 34C8 26 52 26 52 34S8 42 8 34M15 24L17 13L24 21L30 8L36 21L43 13L45 24",
  meteoro: "M44 6Q45 17 56 18Q45 19 44 30Q43 19 32 18Q43 17 44 6ZM34 26L6 54M38 32L22 50M28 22L10 38",
  raio: "M34 4L15 33L28 32L21 56L46 23L32 25L41 4Z",
  lua: "M38 6C18 8 8 24 14 40C20 54 40 58 52 46C36 50 24 40 24 28C24 18 30 10 38 6Z"
};
const faisca = (x, y, r) => `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`;
const caixa = (classe, vb, pos, dentro) => `<svg class="${classe}" viewBox="${vb}" style="${pos}">${dentro}</svg>`;
const rota = (d, classe = "") => `<path class="${classe}" d="${d}"/>`;
const constelacoes = [
  [[8,70],[34,48],[58,60],[82,24],[112,12]],
  [[10,14],[30,40],[62,32],[78,66],[110,78],[62,32]],
  [[14,44],[40,18],[66,36],[92,14],[104,54],[66,36]]
];
const constelacao = (n, pos) => caixa("constelacao", "0 0 120 90", pos,
  rota("M" + constelacoes[n].join("L"), "pontilhado") + rota(constelacoes[n].map(([x, y], k) => faisca(x, y, k % 2 ? 3.5 : 6)).join(""), "ouro"));
const chuva = pos => caixa("chuva", "0 0 60 60", pos,
  rota("M10 4v12M26 14v18M44 2v14M52 28v12M16 34v10", "pontilhado") + rota(faisca(10,22,5) + faisca(26,39,6) + faisca(44,22,4) + faisca(52,46,3) + faisca(16,50,3), "ouro"));
const tintas = [["#b7a0d8","#6f4f9e","#d9cbea"],["#8d6bb8","#c9a9d6","#3f3578"],["#a78bc4","#713b69","#cdb8e6"]];
const arranjos = [
  { mancha: "left:-70px;top:-60px", recorte: "right:-18px;top:96px", amostras: "right:74px;bottom:16px", const: [0,"right:24px;bottom:52px;width:170px"], chuva: "left:30px;top:54px",
    d: [["lua","right:28px;top:24px"],["asa","left:22px;bottom:48px;width:60px;height:60px"]] },
  { mancha: "right:-80px;bottom:-50px", recorte: "left:-24px;top:40px", const: [1,"left:-16px;top:70px;width:230px"], predios: "right:40px;bottom:5px",
    d: [["morcego","right:18px;top:20px"],["meteoro","left:6px;bottom:44px"]] },
  { mancha: "right:-60px;top:-70px", amostras: "left:74px;bottom:16px", const: [2,"right:-10px;top:4px;width:160px"],
    d: [["pena","left:2px;top:96px"],["raio","right:6px;top:310px;width:32px;height:40px"],["mascara","right:30px;bottom:12px"]] },
  { mancha: "left:-80px;bottom:-40px", recorte: "right:-20px;bottom:120px", const: [0,"right:-20px;top:44px;width:220px"], chuva: "left:2px;top:300px",
    d: [["caduceu","right:8px;bottom:44px"],["halo","left:12px;top:6px"],["vento","left:60px;bottom:6px"]] },
  { mancha: "right:-90px;top:120px", amostras: "right:70px;bottom:16px", const: [1,"right:12px;bottom:56px;width:180px"],
    d: [["lira","right:22px;top:24px"],["morcego","left:4px;bottom:44px"],["lua","left:8px;top:14px;width:30px;height:30px"]] },
  { mancha: "left:-60px;top:200px", recorte: "right:-18px;top:30px", const: [2,"left:30px;bottom:2px;width:130px"], chuva: "right:2px;top:250px",
    d: [["arpeu","right:8px;bottom:44px"],["halo","right:60px;top:12px"],["pena","left:2px;top:14px"]] }
];
function arte(i) {
  const a = arranjos[i % arranjos.length];
  const [c1, c2, c3] = tintas[i % tintas.length];
  const peca = (classe, pos, dentro = "") => pos ? `<div class="${classe}" style="${pos}">${dentro}</div>` : "";
  return `<div class="deco" style="--c1:${c1};--c2:${c2};--c3:${c3}" aria-hidden="true">${
    peca("mancha", a.mancha)}${peca("recorte", a.recorte)}${peca("amostras", a.amostras, "<i></i><i></i><i></i><i></i>")}${
    constelacao(...a.const)}${a.chuva ? chuva(a.chuva) : ""}${
    a.predios ? caixa("predios", "0 0 160 50", a.predios, rota("M2 48V30H16V48M20 48V16H32V48M26 16V8M36 48V26L46 20L56 26V48M62 48V6H76V48M82 48V34H100V48M106 48V18H118V24H126V48M132 48V30H150V48M1 49Q80 46 158 48M66 14h3M69 24h3M24 24h3M111 30h3")) : ""}${
    a.d.map(([n, pos]) => caixa("risco", "0 0 60 60", pos, rota(desenhos[n], n === "raio" ? "violeta" : n === "lua" ? "ouro" : ""))).join("")}</div>`;
}

const prosa = p => (p.paragrafos || []).map(t => tag("p", "", t)).join("");

const layouts = {
  rosto: p => tag("h2", "", p.titulo) + tag("p", "", p.texto) + tag("div", "assinatura", p.assinatura),
  obra: p => tag("h2", "", p.titulo) + figura(p.imagem, p.legenda),
  galeria: p => tag("h2", "", p.titulo) + p.imagens.slice(0, 3).map(i => figura(i.src, i.legenda)).join(""),
  "texto-imagem": p => tag("h2", "", p.titulo) + figura(p.imagem, p.legenda) + prosa(p),
  texto: p => tag("h2", "", p.titulo) + prosa(p) + tag("div", "assinatura", p.assinatura)
};

const temas = { hermes: ["asa", "caduceu", "lira", "pena"], batfamilia: ["morcego", "mascara", "arpeu", "morcego"], genshin: ["meteoro", "halo", "raio", "lua"] };
layouts.capitulo = p => `<div class="deco">${constelacao(0, "left:20px;top:92px;width:240px")}${constelacao(1, "right:10px;bottom:88px;width:220px")}${chuva("left:200px;top:28px")}${
  (temas[p.tema] || temas.genshin).map((n, k) => caixa("risco r" + k, "0 0 60 60", "", rota(desenhos[n]))).join("")}</div>${
  tag("div", "romano", p.numero)}${tag("h2", "", p.titulo)}${tag("p", "", p.frase)}`;

const item = i => {
  const dentro = i.tipo === "adesivo" && i.imagem ? img(i.imagem, "")
    : i.desenho === "xxi" ? tag("b", "", CONTEUDO.marca)
    : i.tipo === "polaroid" ? img(i.imagem, i.legenda) + tag("span", "", i.legenda)
    : i.tipo === "bilhete" ? esc(i.texto)
    : caixa("risco", "0 0 60 60", "", rota(i.desenho === "estrela" ? faisca(30, 30, 27) : desenhos[i.desenho] || desenhos.lua));
  return `<div class="item ${esc(i.tipo)}" style="left:${+i.x}%;top:${+i.y}%;rotate:${+i.giro || 0}deg">${dentro}</div>`;
};
layouts.mural = p => tag("h2", "", p.titulo) + `<div class="mural-area">${tag("p", "segredo", p.segredo)}${p.itens.map(item).join("")}</div>`;

Object.assign(layouts, INTERATIVOS);

const { capa, paginas, contracapa, fundo } = CONTEUDO;
const raiz = document.documentElement.style;
raiz.setProperty("--fundo-img", `url("${new URL(fundo.imagem, document.baseURI).href}")`);
raiz.setProperty("--fundo-cor", fundo.corOverlay);
raiz.setProperty("--fundo-opacidade", fundo.opacidadeOverlay);
raiz.setProperty("--fundo-blur", fundo.blurPx + "px");
document.body.insertAdjacentHTML("afterbegin", '<div id="fundo" aria-hidden="true"></div>');

const guarda = '<div class="guarda"></div>';
const miolo = paginas.map((p, i) => {
  const duas = p.tipo === "galeria" && p.imagens.length === 2 ? " duas" : "";
  return `<div class="pagina ${p.tipo}${duas}">${p.tipo === "capitulo" ? "" : arte(i)}${layouts[p.tipo](p)}<span class="numero">${i + 1}</span></div>`;
});
if (miolo.length % 2) miolo.push(`<div class="pagina">${arte(miolo.length)}</div>`);

const faces = [
  `<div class="capa">${img(capa.imagem, "Capa")}</div>`,
  guarda, ...miolo, guarda,
  `<div class="contra">${tag("p", "", contracapa.mensagem)}${tag("div", "assinatura", contracapa.assinatura)}${tag("div", "data", contracapa.data)}</div>`
];
const N = faces.length / 2;

livro.innerHTML = ["sombra esq", "sombra dir", "tabua esq", "tabua dir", "bloco esq", "bloco dir", "corte esq", "corte dir", "lombada frontal", "lombada traseira"]
  .map(c => `<div class="${c}"></div>`).join("");
const folhas = Array.from({ length: N }, (_, i) => {
  const el = document.createElement("div");
  const dura = i === 0 || i === N - 1 ? " dura" : "";
  el.className = "folha";
  el.innerHTML = ["frente", "verso"].map((lado, j) => `<div class="face ${lado}${dura}">${faces[i * 2 + j]}<div class="luz"></div></div>`).join("");
  return livro.appendChild(el);
});

let atual = 0, ocupado = false, s = 1, gesto = null, topo = 1;
const pose = (i, virada) => `translateZ(${(virada ? i + 1 : N - i)}px) rotateY(${virada ? -180 : 0}deg)`;
const noAr = angulo => `translateZ(${N + 3}px) rotateY(${angulo}deg)`;
const q = c => livro.querySelector(c);
function camadas(i) {
  folhas.forEach((el, k) => {
    const emGiro = i !== undefined;
    el.querySelector(".frente").style.visibility = (emGiro ? k === i || k === i + 1 : k === atual) ? "visible" : "hidden";
    el.querySelector(".verso").style.visibility = (emGiro ? k === i || k === i - 1 : k === atual - 1) ? "visible" : "hidden";
  });
}
const faltam = () => typeof TRAVA !== "undefined" && TRAVA.travaAtiva ? Math.max(0, new Date(TRAVA.dataLiberacao) - Date.now()) : 0;
const limitar = (v, max) => Math.max(0, Math.min(v, max));

function arrumar() {
  const frente = atual === 0, tras = atual === N;
  const x = frente ? -W / 2 : tras ? W / 2 : 0;
  const giro = frente ? 16 : tras ? -16 : 0;
  livro.style.transform = `translateX(${x}px) rotateX(12deg) rotateY(${giro}deg)`;
  for (const c of ["sombra", "tabua", "bloco", "corte"]) {
    q(`.${c}.esq`).classList.toggle("off", frente || (tras && !ocupado && c !== "sombra"));
    q(`.${c}.dir`).classList.toggle("off", tras || (frente && c === "bloco"));
  }
  q(".frontal").classList.toggle("off", !frente);
  q(".traseira").classList.toggle("off", !tras);
  livro.querySelectorAll(".face.ativa").forEach(f => f.classList.remove("ativa"));
  folhas[atual]?.querySelector(".frente").classList.add("ativa");
  folhas[atual - 1]?.querySelector(".verso").classList.add("ativa");
  pausarVideos();
  ajustar();
}

function ajustar() {
  const largura = atual === 0 || atual === N ? W + 110 : W * 2 + 60;
  s = Math.min(innerWidth / largura, innerHeight / (H + (faltam() ? 230 : 90)), 1.3);
  escala.style.transform = `scale(${s})`;
}

function animar(i, quadros, brilho, duracao) {
  ocupado = true;
  const el = folhas[i];
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const opcoes = { duration: reduz ? 1 : duracao, easing: "cubic-bezier(.45,.05,.25,1)" };
  el.querySelectorAll(".luz").forEach(l => { l.style.opacity = 0; l.animate(brilho.map(opacity => ({ opacity })), opcoes); });
  const anim = el.animate(quadros.map(transform => ({ transform })), opcoes);
  el.style.transform = quadros[quadros.length - 1];
  anim.onfinish = () => { ocupado = false; arrumar(); camadas(); };
  camadas(i);
  livro.style.transitionDuration = escala.style.transitionDuration = opcoes.duration + "ms";
  const saindoDoFim = i === N - 1 && atual < N;
  livro.querySelectorAll(".esq").forEach(p => p.style.transitionDelay = saindoDoFim ? "0s" : "");
  arrumar();
}

function virar(dir) {
  const i = dir > 0 ? atual : atual - 1;
  if (faltam() || ocupado || gesto?.dir || i < 0 || i >= N) return;
  atual += dir;
  animar(i, [pose(i, dir < 0), noAr(-90), pose(i, dir > 0)], [0, .42, 0], 1100);
}

folhas.forEach((el, i) => el.style.transform = pose(i, false));
arrumar();
camadas();

addEventListener("resize", ajustar);
addEventListener("keydown", e => {
  if (e.key === "ArrowRight") virar(1);
  if (e.key === "ArrowLeft") virar(-1);
});

function zona(x) {
  if (faltam()) return 0;
  const d = (x - innerWidth / 2) / s;
  if (atual === 0) return Math.abs(d) < W / 2 ? 1 : 0;
  if (atual === N) return Math.abs(d) < W / 2 ? -1 : 0;
  return d > W * .6 && d < W + 20 ? 1 : d < -W * .6 && d > -W - 20 ? -1 : 0;
}
mesa.addEventListener("pointerdown", e => {
  if (gesto || e.button) return;
  const peca = e.target.closest(".face.ativa .item");
  gesto = { id: e.pointerId, x: e.clientX, y: e.clientY, peca, p: 0 };
  if (peca) Object.assign(gesto, { left: peca.offsetLeft, top: peca.offsetTop }), peca.style.zIndex = ++topo;
});

addEventListener("pointermove", e => {
  if (!gesto) { mesa.style.cursor = zona(e.clientX) ? "grab" : "default"; return; }
  if (e.pointerId !== gesto.id) return;
  const dx = e.clientX - gesto.x, dy = e.clientY - gesto.y, { peca } = gesto;
  if (peca) {
    const area = peca.parentElement;
    peca.style.left = limitar(gesto.left + dx / s, area.clientWidth - peca.offsetWidth) + "px";
    peca.style.top = limitar(gesto.top + dy / (s * .98), area.clientHeight - peca.offsetHeight) + "px";
    return;
  }
  if (!gesto.dir) {
    const dir = dx < 0 ? 1 : -1, i = dir > 0 ? atual : atual - 1;
    if (Math.abs(dx) < 8 || faltam() || ocupado || i < 0 || i >= N) return;
    Object.assign(gesto, { dir, i });
    camadas(i);
    if (atual === N) livro.querySelectorAll(".tabua.esq, .bloco.esq, .corte.esq").forEach(p => { p.style.transitionDelay = "0s"; p.classList.remove("off"); });
    mesa.style.cursor = "grabbing";
  }
  const p = limitar(-dx * gesto.dir / (W * s * 1.5), 1);
  gesto.p = p;
  const el = folhas[gesto.i];
  el.style.transform = noAr(gesto.dir > 0 ? -180 * p : -180 * (1 - p));
  el.querySelectorAll(".luz").forEach(l => l.style.opacity = .42 * Math.sin(Math.PI * p));
});

function largar(e) {
  if (!gesto || e.pointerId !== gesto.id) return;
  const { peca, dir, i, p, x, y } = gesto;
  const cancelado = e.type === "pointercancel";
  gesto = null;
  if (peca) return;
  if (dir) {
    const completa = !cancelado && p > .3;
    if (completa) atual += dir;
    animar(i, [folhas[i].style.transform, pose(i, completa ? dir > 0 : dir < 0)], [.42 * Math.sin(Math.PI * p), 0], 250 + 500 * (completa ? 1 - p : p));
  } else if (!cancelado && Math.hypot(e.clientX - x, e.clientY - y) < 8) virar(zona(e.clientX));
}
addEventListener("pointerup", largar);
addEventListener("pointercancel", largar);

if (faltam()) {
  document.body.insertAdjacentHTML("beforeend", '<div id="trava" role="timer"><span>abre em</span><b></b></div>');
  const caixaTrava = document.getElementById("trava"), visor = caixaTrava.querySelector("b");
  const contar = () => {
    const resta = faltam();
    if (!resta) {
      clearInterval(relogio);
      caixaTrava.classList.add("saindo");
      setTimeout(() => caixaTrava.remove(), 1300);
      ajustar();
      return;
    }
    const t = Math.ceil(resta / 1000);
    const partes = [Math.floor(t / 86400), Math.floor(t / 3600) % 24, Math.floor(t / 60) % 60, t % 60];
    if (!partes[0]) partes.shift();
    visor.textContent = partes.map(n => String(n).padStart(2, "0")).join(" : ");
  };
  const relogio = setInterval(contar, 250);
  contar();
}
