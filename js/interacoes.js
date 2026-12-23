const CORACAO = `<svg class="coracao" viewBox="0 0 60 54" aria-hidden="true"><path pathLength="1" d="M30 49C20 40 5 31 5 18C5 9 12 4 19 5C25 6 29 11 30 17C32 9 38 3 46 5C53 7 57 13 55 21C52 33 39 42 27 51"/></svg>`;

const INTERATIVOS = {
  "carta-selada": p => `${tag("h2", "", p.titulo)}${tag("p", "", p.convite)}<div class="interativo envelope"><div class="dentro">${p.imagem ? img(p.imagem, "") : ""}${p.selo ? `<div class="amor">${tag("p", "", p.segredo)}${CORACAO}</div>` : tag("p", "", p.segredo)}${tag("div", "assinatura", p.assinatura)}</div><div class="aba"></div><button class="selo" aria-label="Romper o selo">${esc(p.selo || "✦")}</button></div>`,
  raspadinha: p => `${tag("h2", "", p.titulo)}<div class="interativo raspe">${img(p.imagem, "")}${tag("p", "", p.segredo)}<canvas width="372" height="440" data-dica="${esc(p.dica)}"></canvas></div>`,
  puxe: p => `${tag("h2", "", p.titulo)}${tag("p", "", p.convite)}<div class="interativo gaveta"><p class="oculto">${esc(p.segredo)}</p><div class="cartao"><b>✦</b><span>puxe →</span></div></div>`
};

const palco = document.getElementById("livro");
let acao = null;

function raspar(e) {
  const c = acao.el, ctx = c.getContext("2d");
  const x = e.offsetX * c.width / c.clientWidth, y = e.offsetY * c.height / c.clientHeight;
  ctx.globalCompositeOperation = "destination-out";
  ctx.lineWidth = 46;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(...(acao.ultimo || [x, y]));
  ctx.lineTo(x + .1, y);
  ctx.stroke();
  acao.ultimo = [x, y];
}

palco.addEventListener("pointerdown", e => {
  const bloco = e.target.closest(".face.ativa .interativo");
  if (!bloco) return;
  e.stopPropagation();
  const alvo = e.target.closest("canvas, .cartao");
  if (!alvo || acao) return;
  alvo.setPointerCapture(e.pointerId);
  acao = { el: alvo, id: e.pointerId, x: e.clientX, inicio: +alvo.dataset.x || 0 };
  if (alvo.tagName === "CANVAS") raspar(e);
});
palco.addEventListener("pointermove", e => {
  if (!acao || e.pointerId !== acao.id) return;
  e.stopPropagation();
  if (acao.el.tagName === "CANVAS") return raspar(e);
  const max = acao.el.parentElement.clientWidth - 58;
  const x = Math.max(0, Math.min(acao.inicio + (e.clientX - acao.x) / s, max));
  acao.el.dataset.x = x;
  acao.el.style.transform = `translateX(${x}px)`;
});
function soltarAcao(e) {
  if (!acao || e.pointerId !== acao.id) return;
  const c = acao.el;
  acao = null;
  if (c.tagName !== "CANVAS") return;
  const dados = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
  let livres = 0, total = 0;
  for (let i = 3; i < dados.length; i += 160, total++) if (!dados[i]) livres++;
  if (livres / total > .55) c.classList.add("revelada");
}
addEventListener("pointerup", soltarAcao);
addEventListener("pointercancel", soltarAcao);
palco.addEventListener("click", e => {
  const envelope = e.target.closest(".face.ativa .envelope");
  if (!envelope) return;
  e.stopPropagation();
  if (e.target.closest(".selo")) envelope.classList.add("aberta");
});

addEventListener("load", () => document.querySelectorAll(".raspe canvas").forEach(c => {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle = "#4b3275";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.textAlign = "center";
  for (let i = 0; i < 70; i++) {
    ctx.fillStyle = i % 3 ? "#cdb8e6" : "#d6b15e";
    ctx.font = `${8 + i % 4 * 4}px serif`;
    ctx.fillText("✦", (i * 97) % c.width, (i * 61) % c.height);
  }
  ctx.fillStyle = "#f6efdd";
  ctx.font = "600 64px Georgia";
  ctx.fillText("✦", c.width / 2, c.height / 2);
  ctx.font = "20px Georgia";
  ctx.fillText(c.dataset.dica, c.width / 2, c.height / 2 + 40);
}));
