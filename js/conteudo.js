// Imagens ficam em assets/. O nome em cada campo deve ser igual ao do arquivo.
// TRAVA DE ANIVERSÁRIO (usa o relógio do aparelho de quem abrir)
const TRAVA = {
  travaAtiva: false,                        // false = livro liberado, para editar e testar
  dataLiberacao: "2026-12-23T00:00:00"
};

const CONTEUDO = {
  capa: { imagem: "assets/capa.jpg" },
  fundo: { imagem: "assets/fundo.jpg", corOverlay: "#1a1028", opacidadeOverlay: 0.65, blurPx: 6 },
  paginas: [
    { tipo: "rosto", titulo: "Oi Luhtaki!! Blast HERE!!",
      texto: "Nossa, Luh, já faz quase 3 anos desde que eu te conheci e, de verdade, vc conseguiu participar de períodos mt importantes da minha vida. Sei que já brigamos e nos desentendemos muito, mas acho que é isso que faz nossa amizade ser tão especial, entt eu fiz isso aqui para relembrar vários momentos!!" },

    // Capítulo I
    { tipo: "capitulo", numero: "I", titulo: "O começo", frase: "YSMP & Uranos", tema: "hermes" },
    { tipo: "texto", titulo: "Uranos & kkj", paragrafos: [
      "Em 2024 (EU ACHO, nn lembro direito) a gente começou a conversar. A gente já se conhecia por conta do YSMP, vulgo Yokai, mas nunca chegamos a conversar. Foi no início do Uranos que ficamos realmente próximos.",
      "Eu, vc e a kkj passamos vários momentos MT LEGAIS com a ilha flutuante, eu virando vilão e o vídeo do bolo. Acho que isso forjou uma amizade inseparável!"] },
    { tipo: "galeria", titulo: "Uranos", imagens: [
      { src: "assets/foto1.jpg", legenda: "A ilha flutuante" },
      { src: "assets/bolo.mp4", legenda: "O vídeo do bolo" } ] },

    // Capítulo II
    { tipo: "capitulo", numero: "II", titulo: "O que a gente fez", frase: "Jogos, calls e lores", tema: "batfamilia" },
    { tipo: "carta-selada", titulo: "Nossa trajetória",
      convite: "Desde então fizemos mts coisas juntos. Nossos sonas mudaram, a gente amadureceu e cresceu, e muita coisa fizemos juntos.",
      segredo: "Teve o jogo que nunca saiu (meu menino Midnight Secrets, que foi assim que viramos amigos). Teve o Sanctum, a gente jogando Mouthwashing, dublando Until Then, ideias, lores, Baldur's Gate, você me explicando a lore de Genshin," },
    { tipo: "carta-selada", titulo: "Nossa trajetória",
      segredo: "jogando vários jogos no Roblox, vários jogos de terror, a gente em call com a câmera ligada, o Nox, a gente assistindo EPIC juntos, falando sobre Ordem, Helluva Boss, anime das meninas homens bonitos e mais um milhão de coisas que a gente fez juntos!" },
    { tipo: "mural", titulo: "Memórias", itens: [
      { tipo: "polaroid", imagem: "assets/foto2.jpg", legenda: "Midnight Secrets", x: 2, y: 2, giro: -5 },
      { tipo: "polaroid", imagem: "assets/foto3.jpg", legenda: "Sanctum", x: 50, y: 12, giro: 4 },
      { tipo: "polaroid", imagem: "assets/foto4.jpg", legenda: "lore de Genshin", x: 16, y: 54, giro: -2 },
      { tipo: "bilhete", texto: "Mouthwashing", x: 54, y: 62, giro: 6 },
      { tipo: "bilhete", texto: "Until Then", x: 3, y: 42, giro: 3 },
      { tipo: "adesivo", desenho: "estrela", x: 76, y: 82, giro: 8 } ] },
    { tipo: "mural", titulo: "& Caos", segredo: "e mais um milhão de coisas que a gente fez juntos!", itens: [
      { tipo: "polaroid", imagem: "assets/foto5.jpg", legenda: "call", x: 4, y: 16, giro: -6 },
      { tipo: "polaroid", imagem: "assets/foto6.jpg", legenda: "Roblox", x: 47, y: 30, giro: 5 },
      { tipo: "bilhete", texto: "Baldur's Gate", x: 50, y: 4, giro: -4 },
      { tipo: "bilhete", texto: "EPIC", x: 6, y: 68, giro: 3 },
      { tipo: "bilhete", texto: "Ordem", x: 52, y: 74, giro: -3 },
      { tipo: "adesivo", desenho: "estrela", x: 4, y: 2, giro: -8 } ] },

    // Capítulo III
    { tipo: "capitulo", numero: "III", titulo: "Os designs", frase: "Blast, Eli, Kael, Kauê, Imra e Duman", tema: "genshin" },
    { tipo: "texto", titulo: "Seus personagens", paragrafos: [
      "E tbm nn posso deixar de falar OS MILHARES DE DESIGNS DE PERSONAGENS! Luh, vc criou todos sem exceção..."] },
    { tipo: "galeria", titulo: "Designs", imagens: [
      { src: "assets/foto7.jpg", legenda: "Blast" },
      { src: "assets/foto8.jpg", legenda: "Eli" },
      { src: "assets/foto9.jpg", legenda: "Kael" } ] },
    { tipo: "galeria", titulo: "Designs", imagens: [
      { src: "assets/foto10.jpg", legenda: "Kauê" },
      { src: "assets/foto11.jpg", legenda: "Imra" },
      { src: "assets/Duman2.png", legenda: "Duman" } ] },

    // Final
    { tipo: "texto", titulo: "Do fundo do coração", paragrafos: [
      "E, de verdade, vc tem um lugar BEM GRANDE no fundo do meu coração, e vc sabe que pode contar comigo para tudo. Msm brigando, eu nunca vou dexiar de te incomodar!"] },
    { tipo: "raspadinha", titulo: "Raspe aqui",
      imagem: "assets/foto12.jpg",   
      segredo: "A gente ainda vai se encontrar pessoalmente e sair para resenhar, e eu vou fazer questão de te irritar!",
      dica: "raspe para revelar" },
    { tipo: "carta-selada", titulo: "Nunca mude",
      convite: "Eu gosto muito de vc e espero que dure para sempre. Luh, muito, muito obrigado por ser exatamente essa pessoa que vc é. Nunca mude!!",
      segredo: "Eu te amo, Luh!", selo: "XXI" },
    { tipo: "rosto" }
  ],
  contracapa: {
    mensagem: "Com amor, do seu amigo chifrudo, Bl4ast!!!",
    assinatura: "XXI"
  }
};