/* ==========================================================
   CONFIGURAÇÃO DO PORTFÓLIO — edite só este arquivo.
   ========================================================== */
window.PORTFOLIO = {
  nome: "Robherty Vinicios",
  apelido: "Vini",
  idade: 24,
  anosEditando: 4,

  contato: {
    instagram: "https://www.instagram.com/robherty_/",
    instagramUser: "@robherty_",
    youtube: "https://www.youtube.com/@ViniMKR",
    youtubeUser: "@ViniMKR",
    email: "robhertyv@gmail.com",      // ex.: "contato@seudominio.com"  (vazio = botão escondido)
    whatsapp: "5562981598399"    // ex.: "5511999999999"           (só números, com DDI)
  },

  /* Showreel principal (aparece no monitor do topo e no destaque).
     Use o ID do YouTube OU um arquivo .mp4 local (ex.: "videos/showreel.mp4"). */
  showreel: { youtube: "", mp4: "" },

  /* MELHORES EDIÇÕES ---------------------------------------
     formato: "vertical" (curtos) ou "horizontal" (longos)
     drive:   ID do Google Drive (trecho entre /d/ e /view; arquivo como "Qualquer pessoa com o link")
     video:   nome da capa/prévia em assets/previews/ (nome.jpg e nome.mp4)
     youtube: "ID do vídeo"  (alternativa ao Drive)
     destaque: true -> vira o vídeo grande do topo da seção
  */
  trabalhos: [
    { titulo: "Do Zero Sem Investir", cliente: "VSL", formato: "horizontal", destaque: true,
      video: "vsl-do-zero", drive: "1-Sb7yTmk31ky74pKDWL0sMrBVNH9Folk", duracao: "21:57", tags: ["VSL", "Motion", "Tipografia"] },

    { titulo: "Grupos de Risco", cliente: "Pacto Soluções", formato: "horizontal",
      video: "grupos-de-risco", drive: "1yCPKWOP22eHlWq5LAZ7Ik9I_dBLTB5na", duracao: "0:35", tags: ["Institucional"] },
    { titulo: "Aplicativo Pacto Flow", cliente: "Pacto Soluções", formato: "horizontal",
      video: "pacto-flow", drive: "1YGGpqi7Qczrm5EozKWa2d3lCTyLcvmw9", duracao: "1:01", tags: ["Produto"] },
    { titulo: "Vídeo longo com inserts", formato: "horizontal",
      video: "longo-inserts", drive: "1sUWMy0bHDXY5iCFMmrYzwJ7h8FG1o-Hf", duracao: "0:30", tags: ["Inserts", "Motion"] },

    { titulo: "Reel 01", formato: "vertical", video: "reel-01", drive: "1FqQZdqXlrr1ytEMwx0j0kyyiKehWBUNO", duracao: "2:24" },
    { titulo: "Reel 02", formato: "vertical", video: "reel-02", drive: "1Zd-c_v8i63nQ1UWtHeHmAbdi6_hBmp7a", duracao: "0:39" },
    { titulo: "Reel 03", formato: "vertical", video: "reel-03", drive: "1Land5JKChgEZlSon80d7xAHTaFZC1XOd", duracao: "1:28" },
    { titulo: "Reel 04", formato: "vertical", video: "reel-04", drive: "1E-a_yhwnGfmV6ATMz9u0OiVuqFBxvD7c", duracao: "1:02" },
    { titulo: "Reel 05", formato: "vertical", video: "reel-05", drive: "11uJvUnnTeLWgdEM1AT6vvoVIC5104Aj9", duracao: "0:51" },
    { titulo: "Vídeo curto", formato: "vertical", video: "curto-01", drive: "1-8JfzOHq3jwcgQrB-L_Ar4waaFnhpI2C", duracao: "0:22" }
  ],

  /* Vídeos do canal @ViniMKR */
  canal: [
    { id: "-nlzK0dYXUI", titulo: "Exercite sua edição de vídeo.", duracao: "15:53" },
    { id: "a0ABYYf__f4", titulo: "EDITOR, como organizar seu PROJETO.", duracao: "9:55" },
    { id: "h_E1cDkEDvM", titulo: "Virar editor ficou super fácil.", duracao: "7:20" },
    { id: "ODhSYajkxoY", titulo: "Adobe com IA.", duracao: "7:56" },
    { id: "uI7OUaRswKw", titulo: "Movimento Anti-Edição, narrativa é importante", duracao: "7:02" },
    { id: "6BYMh2TG19Y", titulo: "Como começar como social media? O que não fazer!", duracao: "6:28" }
  ]
};
