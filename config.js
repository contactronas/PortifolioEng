
/* ==========================================================
   CONFIGURAÇÃO DO PORTFÓLIO — edite só este arquivo.
   ========================================================== */

const DRIVE_THUMB = id =>
  `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w1600`;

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
    email: "robhertyv@gmail.com"
  },

  /* Showreel principal */
  showreel: { youtube: "", mp4: "" },

  /* SELECTED WORK */
  trabalhos: [
    {
      titulo: "Video Longform",
      cliente: "Ronas",
      formato: "horizontal",
      destaque: true,
      drive: "1cJEJ-uiSBf8avfukbpllWbu3GdZQYqx2",
      capa: DRIVE_THUMB("1cJEJ-uiSBf8avfukbpllWbu3GdZQYqx2")
    },
    {
      titulo: "Video Short 01",
      cliente: "Ronas",
      formato: "vertical",
      drive: "13sDpzoqZbuBRejVczxUuVqYkALVocTnx",
      capa: DRIVE_THUMB("13sDpzoqZbuBRejVczxUuVqYkALVocTnx")
    },
    {
      titulo: "Video Short 02",
      cliente: "Ronas",
      formato: "vertical",
      drive: "1BdoEYiawE9H4_wYcwOMTD-GzFDSUpBWj",
      capa: DRIVE_THUMB("1BdoEYiawE9H4_wYcwOMTD-GzFDSUpBWj")
    },
    {
      titulo: "Video Short 03",
      cliente: "Ronas",
      formato: "vertical",
      drive: "1IICixYdn3gHeZv28i1RwRWWHSxTe9Dyy",
      capa: DRIVE_THUMB("1IICixYdn3gHeZv28i1RwRWWHSxTe9Dyy")
    }
  ]
};

/* Imagens de identidade visual */
(() => {
  const applyHostedImages = () => {
    const favicon = document.querySelector('link[rel~="icon"]');

    if (favicon) {
      favicon.href =
        "https://robherty-portfolio-bqn6nz0xg-robherty.vercel.app/assets/avatar.jpg";
    }

    const aboutImage = document.querySelector(".about-photo img");

    if (aboutImage) {
      aboutImage.src =
        "https://raw.githubusercontent.com/contactronas/PortifolioEng/refs/heads/main/robherty.webp";
    }

    const socialImage = document.querySelector('meta[property="og:image"]');

    if (socialImage) {
      socialImage.content =
        "https://raw.githubusercontent.com/contactronas/PortifolioEng/refs/heads/main/robherty.webp";
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyHostedImages, {
      once: true
    });
  } else {
    applyHostedImages();
  }
})();
