document.addEventListener("DOMContentLoaded", () => {
  console.log("Xaxhi Industry Website geladen.");

  // Setzt das aktuelle Jahr in den Footer
  const aktuellesJahr = new Date().getFullYear();
  document.getElementById("jahr").textContent = aktuellesJahr;

  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("fullscreen-nav");

  toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    nav.classList.toggle("show");
  });

  // Mitglieder-Daten
  const mitglieder = [
    {
      name: "Rejan „Rojo“ Memeti",
      bild: "Bilder/Rejan-kappe-2.png",
      text: "Still, ruhig, analytisch – bis er den Code sieht, der nicht läuft. Dann wird's persönlich. Zwischen Kabelsalat und Chaos: immer die stabilste Verbindung der Gruppe.",
      instagram: "https://www.instagram.com/rejan.sk1/",
      tiktok: "https://www.tiktok.com/@erdapossible"
    },
    {
      name: "Ahmed „Xhaxh“ Shabani",
      bild: "Bilder/ahmed2.jpg",
      text: "1.90 Albaner joggt rückwärts nach Frauenfeld, schreit dabei ‚Messi ist mein Vater!‘ und verkauft dabei imaginäre Döner. Sein linker Schuh spielt besser Fußball als du – und der hat nicht mal Schnürsenkel",
      instagram: "https://www.instagram.com/ahmed.shabanii/",
      tiktok: "https://www.tiktok.com/@xhaxhi.merson"
    },
    {
      name: "Amar „Daja“ Sulajmani",
      bild: "Bilder/Amar.jpg",
      text: "Gibt Ratschläge, die klingen wie Mafia-Weisheiten. 'Vertrau mir, Bruder.'",
      instagram: "https://www.instagram.com/amar.sulajmani/",
      tiktok: "https://www.tiktok.com/@amar.sulajmani_"
    },
    {
      name: "Ijad „Pablo“ Isufi",
      bild: "Bilder/Ijad.jpg",
      text: "Hauptberuflich Meme-Dealer. Nebenberuflich verloren im GPS.",
      instagram: "https://www.instagram.com/ijad.isufi77/",
      tiktok: "https://www.tiktok.com/@ijad770"
    },
    {
      name: "Rahmetulla „Boomer“ Muradi",
      bild: "Bilder/Rahmetulla.jpg",
      text: "Technisch gesehen jung, aber innerlich Jahrgang 1965.",
      instagram: "https://www.instagram.com/rejan.sk1/",
      tiktok: "https://www.tiktok.com/@USERNAME"
    },
    {
      name: "Ermal „Mali“ Ademi",
      bild: "Bilder/Ermal.jpg",
      text: "Kennt mehr Vornamen als dein Kontaktbuch. Bei ihm vibriert das Handy öfter als der Gruppenchat – und das ist keine Übertreibung.",
      instagram: "https://www.instagram.com/mali.gv7/",
      tiktok: "https://www.tiktok.com/@malixuser2"
    },
    {
      name: "Altin „Tini“ Limani",
      bild: "Bilder/Altin.jpg",
      text: "Hat mehr Selbstbewusstsein als ein Cristiano Ronaldo."
    },
    {
      name: "Sherif „Shero“ Imeri",
      bild: "Bilder/sherif.jpg",
      text: "Lacht mehr als er redet – und das will was heissen."
    },
    {
      name: "Edin Sejfulai",
      bild: "Bilder/Edin.jpg",
      text: "Gerüchten zufolge ist er noch Teil der Gruppe. Sichtungen sind selten."
    },
    {
      name: "Hamdi „Yashakari“ Sabani",
      bild: "Bilder/Hamdi.jpg",
      text: "Boxer im Ring, Gentleman daneben. Wenn er mit den Fäusten nicht trifft, dann mit seinen legendären Kontersprüchen. Immer ready – im Gym und im Leben."
    },
    {
      name: "Sertan „Abi“ Serpek",
      bild: "Bilder/abi-kante.jpeg",
      text: "Ist da, redet wenig, trifft immer. In Fifa und im Leben. Man vermutet das er auch Knieprobleme wegen seiner unglaublichen Spielerkarriere hat.",
      instagram: "https://www.instagram.com/ardaguler/",
      tiktok: "https://www.tiktok.com/@excoachokan"
    }
  ];

  // Zeigt ein Mitglied an (falls vorhanden)
  window.zeigeMitglied = function (index) {
  const mitglied = mitglieder[index];

  document.getElementById("mitglied-bild").src = mitglied.bild;
  document.getElementById("mitglied-bild").alt = mitglied.name;

  document.getElementById("mitglied-text").innerHTML = `
    <h3>${mitglied.name}</h3>
    <p>${mitglied.text}</p>

    <div class="social-links">

      ${mitglied.instagram ? `
        <a href="${mitglied.instagram}" target="_blank"
           rel="noopener noreferrer" class="social-instagram">
          Instagram
        </a>
      ` : ""}

      ${mitglied.tiktok ? `
        <a href="${mitglied.tiktok}" target="_blank"
           rel="noopener noreferrer" class="social-tiktok">
          TikTok
        </a>
      ` : ""}

    </div>
  `;
};

  // Memories-Seite automatisch laden
    // Memories – Galerie

  const memoriesGrid = document.getElementById("memories-grid");

  if (memoriesGrid) {

    const memoryImages = [...(window.memoryImages || [])];

    const loadMoreBtn = document.getElementById("load-more-memories");
    const memoriesCount = document.getElementById("memories-count");

    const lightbox = document.getElementById("memory-lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCounter = document.getElementById("lightbox-counter");

    const imagesPerLoad = 12;

    let loadedImages = 0;
    let currentIndex = 0;

    // Bilder zufällig mischen

    for (let i = memoryImages.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [memoryImages[i], memoryImages[j]] =
        [memoryImages[j], memoryImages[i]];
    }

    // Bilder laden

    function loadImages() {

      const nextImages = memoryImages.slice(
        loadedImages,
        loadedImages + imagesPerLoad
      );

      nextImages.forEach((src, index) => {

        const realIndex = loadedImages + index;

        const card = document.createElement("button");
        card.className = "memory-card";

        const img = document.createElement("img");

        img.src = src;
        img.alt = `Xhaxhi Memory ${realIndex + 1}`;
        img.loading = "lazy";

        card.appendChild(img);
        memoriesGrid.appendChild(card);

        card.addEventListener("click", () => {
          openLightbox(realIndex);
        });

      });

      loadedImages += nextImages.length;

      memoriesCount.textContent =
        `${loadedImages} von ${memoryImages.length} Erinnerungen`;

      loadMoreBtn.hidden =
        loadedImages >= memoryImages.length;
    }

    // Vollbild öffnen

    function openLightbox(index) {

      currentIndex = index;

      updateLightbox();

      lightbox.classList.add("show");
      document.body.style.overflow = "hidden";
    }

    function updateLightbox() {

      lightboxImg.src = memoryImages[currentIndex];

      lightboxCounter.textContent =
        `${currentIndex + 1} / ${memoryImages.length}`;
    }

    function closeLightbox() {

      lightbox.classList.remove("show");
      document.body.style.overflow = "";
    }

    function nextImage() {

      currentIndex =
        (currentIndex + 1) % memoryImages.length;

      updateLightbox();
    }

    function prevImage() {

      currentIndex =
        (currentIndex - 1 + memoryImages.length)
        % memoryImages.length;

      updateLightbox();
    }

    loadMoreBtn.addEventListener("click", loadImages);

    document.getElementById("lightbox-close")
      .addEventListener("click", closeLightbox);

    document.getElementById("lightbox-next")
      .addEventListener("click", nextImage);

    document.getElementById("lightbox-prev")
      .addEventListener("click", prevImage);

    lightbox.addEventListener("click", event => {

      if (event.target === lightbox) {
        closeLightbox();
      }

    });

    // Tastatursteuerung

    document.addEventListener("keydown", event => {

      if (!lightbox.classList.contains("show")) return;

      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") nextImage();
      if (event.key === "ArrowLeft") prevImage();

    });

    // Wischfunktion auf dem Handy

    let touchStartX = 0;

    lightboxImg.addEventListener("touchstart", event => {

      touchStartX = event.changedTouches[0].screenX;

    }, { passive: true });

    lightboxImg.addEventListener("touchend", event => {

      const touchEndX = event.changedTouches[0].screenX;
      const difference = touchStartX - touchEndX;

      if (difference > 50) nextImage();
      if (difference < -50) prevImage();

    }, { passive: true });

    // Erste Bilder anzeigen

    loadImages();

  }

});