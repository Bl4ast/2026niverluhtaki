const icone = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const ICONES = {
  play: icone("M8 5L19 12L8 19Z"), pausa: icone("M8 5V19M16 5V19"),
  som: icone("M4 9H8L13 5V19L8 15H4ZM16 9Q19 12 16 15"), mudo: icone("M4 9H8L13 5V19L8 15H4ZM16 9L21 15M21 9L16 15"),
  tela: icone("M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15")
};
const origem = m => (typeof m === "object" ? m?.src : m) || "";
const ehVideo = m => /\.(mp4|webm|mov)$/i.test(origem(m));

function player(m, titulo) {
  const o = typeof m === "object" ? m : {};
  const src = origem(m) + (o.poster ? "" : "#t=0.1");
  const botao = (acao, nome, desenho) => `<button type="button" class="ctrl ${acao}" aria-label="${nome}">${desenho}</button>`;
  return `<div class="player"><video src="${esc(src)}" preload="metadata" playsinline title="${esc(titulo)}"${o.poster ? ` poster="${esc(o.poster)}"` : ""}${o.loop ? " loop" : ""}${o.muted ? " muted" : ""}></video>${botao("central", "Tocar ou pausar", ICONES.play)}<div class="controles ctrl"><div class="trilho" role="slider" aria-label="Posição do vídeo"><i></i></div><span class="tempo">0:00 / 0:00</span>${botao("som", "Ligar ou desligar o som", ICONES.som)}${botao("tela", "Tela cheia", ICONES.tela)}</div></div>`;
}

const pausarVideos = () => document.querySelectorAll(".face:not(.ativa) video").forEach(v => v.pause());
const relogioVideo = t => `${Math.floor((t || 0) / 60)}:${String(Math.floor((t || 0) % 60)).padStart(2, "0")}`;

function ligarPlayer(p) {
  const v = p.querySelector("video"), trilho = p.querySelector(".trilho");
  const central = p.querySelector(".central"), som = p.querySelector(".som");
  v.muted = v.hasAttribute("muted");
  const atualizar = () => {
    central.innerHTML = v.paused ? ICONES.play : ICONES.pausa;
    som.innerHTML = v.muted ? ICONES.mudo : ICONES.som;
    p.classList.toggle("tocando", !v.paused);
    trilho.firstChild.style.width = (v.currentTime / v.duration * 100 || 0) + "%";
    p.querySelector(".tempo").textContent = `${relogioVideo(v.currentTime)} / ${relogioVideo(v.duration)}`;
  };
  ["play", "pause", "timeupdate", "loadedmetadata", "volumechange", "ended"].forEach(n => v.addEventListener(n, atualizar));
  v.addEventListener("loadedmetadata", () => p.closest(".moldura")?.style.setProperty("--r", v.videoWidth / v.videoHeight || 1));

  p.querySelectorAll(".ctrl").forEach(c => ["pointerdown", "mousedown", "touchstart", "click"]
    .forEach(n => c.addEventListener(n, e => e.stopPropagation(), { passive: true })));

  central.addEventListener("click", () => v.paused ? v.play().catch(() => {}) : v.pause());
  som.addEventListener("click", () => v.muted = !v.muted);
  p.querySelector(".tela").addEventListener("click", () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (p.requestFullscreen) p.requestFullscreen();
    else v.webkitEnterFullscreen?.();
  });

  const buscar = e => { if (v.duration) v.currentTime = Math.max(0, Math.min(e.offsetX / trilho.clientWidth, 1)) * v.duration; };
  trilho.addEventListener("pointerdown", e => { trilho.setPointerCapture(e.pointerId); buscar(e); });
  trilho.addEventListener("pointermove", e => { if (trilho.hasPointerCapture(e.pointerId)) buscar(e); });
}

addEventListener("keydown", e => { if (document.fullscreenElement) e.stopImmediatePropagation(); });
document.addEventListener("DOMContentLoaded", () => document.querySelectorAll(".player").forEach(ligarPlayer));
