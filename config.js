/* ==========================================================
   CONFIGURAÇÃO DO PORTFÓLIO — edite só este arquivo.
   ========================================================== */
window.PORTFOLIO = {
  nome: "Ronas",
  apelido: "Ronas",
  idade: 24,
  anosEditando: 4,

  contato: {
    instagram: "https://www.instagram.com/robherty_/",
    instagramUser: "@robherty_",
    discord: "https://discord.com/users/297897583433482242",
    discordUser: "@vinicios.",
    email: "robhertyv@gmail.com" // email shown as a contact link
  },

  /* Showreel principal (aparece no monitor do topo e no destaque).
     Use o ID do YouTube OU um arquivo .mp4 local (ex.: "videos/showreel.mp4"). */
  showreel: { youtube: "", mp4: "" },

  /* SELECTED WORK -------------------------------------------
     formato: "vertical" (curtos) ou "horizontal" (longos)
     drive:   ID do Google Drive (trecho entre /d/ e /view; arquivo como "Qualquer pessoa com o link")
     video:   nome da capa/prévia em assets/previews/ (nome.jpg e nome.mp4)
     youtube: "ID do vídeo"  (alternativa ao Drive)
     destaque: true -> vira o vídeo grande do topo da seção
  */
  trabalhos: [
    { titulo: "Starting from Scratch Without Investing", cliente: "VSL", formato: "horizontal", destaque: true,
      video: "vsl-do-zero", drive: "1-Sb7yTmk31ky74pKDWL0sMrBVNH9Folk", duracao: "21:57", tags: ["VSL", "Motion", "Typography"] },
    { titulo: "Reel 01", formato: "vertical", video: "reel-01", drive: "1FqQZdqXlrr1ytEMwx0j0kyyiKehWBUNO", duracao: "2:24" },
    { titulo: "Reel 02", formato: "vertical", video: "reel-02", drive: "1Zd-c_v8i63nQ1UWtHeHmAbdi6_hBmp7a", duracao: "0:39" },
    { titulo: "Reel 03", formato: "vertical", video: "reel-03", drive: "1Land5JKChgEZlSon80d7xAHTaFZC1XOd", duracao: "1:28" }
  ]
};
