document.addEventListener("DOMContentLoaded", () => {
  const data = typeof SITE_DATA !== "undefined" ? SITE_DATA : null;

  // Mobile menu toggle
  try {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    if (menuBtn && mobileMenu) {
      menuBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
      });
      mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileMenu.classList.add("hidden");
        });
      });
    }
  } catch (e) {}

  // Lightbox setup
  try {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const lightboxClose = document.getElementById("lightbox-close");

    window.openLightbox = (src, caption = "") => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = src;
      if (lightboxCaption) lightboxCaption.textContent = caption;
      lightbox.classList.remove("hidden");
    };

    if (lightboxClose && lightbox) {
      lightboxClose.addEventListener("click", () => {
        lightbox.classList.add("hidden");
      });
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
          lightbox.classList.add("hidden");
        }
      });
    }
  } catch (e) {}

  if (!data) return;

  // Hero & Bio
  try {
    if (data.profile) {
      const heroBio = document.getElementById("hero-bio");
      if (heroBio && data.profile.shortBio) {
        heroBio.textContent = data.profile.shortBio;
      }

      const heroVideo = document.getElementById("hero-video");
      if (heroVideo && data.profile.featuredYoutubeId) {
        heroVideo.src = `https://www.youtube.com/embed/${data.profile.featuredYoutubeId}`;
      }

      const fullBioContainer = document.getElementById("full-bio-container");
      if (fullBioContainer && Array.isArray(data.profile.fullBio)) {
        fullBioContainer.innerHTML = "";
        data.profile.fullBio.forEach((paragraph) => {
          const p = document.createElement("p");
          p.textContent = paragraph;
          fullBioContainer.appendChild(p);
        });
      }

      const epkShortBio = document.getElementById("epk-short-bio");
      if (epkShortBio && data.profile.shortBio) {
        epkShortBio.textContent = data.profile.shortBio;
      }

      const epkBtn = document.getElementById("epk-download-btn");
      if (epkBtn && data.profile.epkPdfUrl) {
        epkBtn.href = data.profile.epkPdfUrl;
      }

      const bloggerBtn = document.getElementById("blogger-btn");
      if (bloggerBtn && data.profile.bloggerUrl) {
        bloggerBtn.href = data.profile.bloggerUrl;
      }
    }
  } catch (e) {}

  // Discography
  try {
    const discoGrid = document.getElementById("discography-grid");
    if (discoGrid && Array.isArray(data.discography)) {
      discoGrid.innerHTML = "";
      data.discography.forEach((album) => {
        const card = document.createElement("article");
        card.className = "bg-[#12161f] border border-white/10 rounded-xl overflow-hidden flex flex-col min-w-0";

        const img = document.createElement("img");
        img.src = album.cover || "";
        img.alt = album.title || "Album cover";
        img.className = "w-full aspect-square object-cover bg-black/40";
        card.appendChild(img);

        const body = document.createElement("div");
        body.className = "p-5 flex-1 flex flex-col justify-between space-y-4 min-w-0";

        const top = document.createElement("div");
        top.className = "space-y-2";

        const year = document.createElement("p");
        year.className = "text-xs uppercase tracking-wider text-amber-400";
        year.textContent = album.year || "";

        const title = document.createElement("h3");
        title.className = "font-display text-xl font-bold text-white break-words";
        title.textContent = album.title || "";

        const desc = document.createElement("p");
        desc.className = "text-sm text-slate-300 leading-relaxed";
        desc.textContent = album.description || "";

        top.appendChild(year);
        top.appendChild(title);
        top.appendChild(desc);

        const links = document.createElement("div");
        links.className = "flex flex-wrap gap-2 pt-2 text-xs font-medium";

        if (album.listenUrl) {
          const listenA = document.createElement("a");
          listenA.href = album.listenUrl;
          listenA.target = "_blank";
          listenA.rel = "noopener";
          listenA.className = "px-3 py-1.5 rounded bg-amber-500 text-black font-semibold";
          listenA.textContent = "Listen";
          links.appendChild(listenA);
        }

        if (album.spotifyUrl) {
          const spotifyA = document.createElement("a");
          spotifyA.href = album.spotifyUrl;
          spotifyA.target = "_blank";
          spotifyA.rel = "noopener";
          spotifyA.className = "px-3 py-1.5 rounded bg-white/10 text-white";
          spotifyA.textContent = "Spotify";
          links.appendChild(spotifyA);
        }

        if (album.youtubeUrl) {
          const ytA = document.createElement("a");
          ytA.href = album.youtubeUrl;
          ytA.target = "_blank";
          ytA.rel = "noopener";
          ytA.className = "px-3 py-1.5 rounded bg-white/10 text-white";
          ytA.textContent = "YouTube";
          links.appendChild(ytA);
        }

        body.appendChild(top);
        body.appendChild(links);
        card.appendChild(body);
        discoGrid.appendChild(card);
      });
    }
  } catch (e) {}

  // Videos & category filter
  try {
    const videosGrid = document.getElementById("videos-grid");
    const filterBtns = document.querySelectorAll(".video-filter-btn");

    const renderVideos = (category = "All") => {
      if (!videosGrid || !Array.isArray(data.videos)) return;
      videosGrid.innerHTML = "";

      const list =
        category === "All"
          ? data.videos
          : data.videos.filter((v) => v.category === category);

      if (!list.length) {
        const empty = document.createElement("p");
        empty.className = "text-sm text-slate-400 col-span-full";
        empty.textContent = "More videos coming soon in this category.";
        videosGrid.appendChild(empty);
        return;
      }

      list.forEach((vid) => {
        const card = document.createElement("div");
        card.className = "bg-[#12161f] border border-white/10 rounded-xl p-3 space-y-3 min-w-0";

        const wrap = document.createElement("div");
        wrap.className = "aspect-video rounded-lg overflow-hidden bg-black";

        const iframe = document.createElement("iframe");
        iframe.src = `https://www.youtube.com/embed/${vid.id}`;
        iframe.title = vid.title || "YouTube Video";
        iframe.className = "w-full h-full border-0";
        iframe.allowFullscreen = true;
        iframe.loading = "lazy";

        wrap.appendChild(iframe);
        card.appendChild(wrap);

        const caption = document.createElement("p");
        caption.className = "text-sm font-medium text-slate-200 px-1 break-words";
        caption.textContent = vid.title || "";
        card.appendChild(caption);

        videosGrid.appendChild(card);
      });
    };

    renderVideos("All");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-cat") || "All";
        filterBtns.forEach((b) => {
          b.className = "video-filter-btn px-4 py-1.5 rounded-full text-xs bg-white/10 text-slate-200";
        });
        btn.className = "video-filter-btn px-4 py-1.5 rounded-full text-xs bg-amber-500 text-black font-semibold";
        renderVideos(cat);
      });
    });
  } catch (e) {}

  // Gallery
  try {
    const galleryGrid = document.getElementById("gallery-grid");
    if (galleryGrid && Array.isArray(data.gallery)) {
      galleryGrid.innerHTML = "";
      data.gallery.forEach((item) => {
        const card = document.createElement("div");
        card.className = "group bg-[#12161f] border border-white/10 rounded-xl overflow-hidden cursor-pointer min-w-0";

        const img = document.createElement("img");
        img.src = item.src || "";
        img.alt = item.caption || "Gallery photo";
        img.className = "w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-300";

        const cap = document.createElement("p");
        cap.className =
