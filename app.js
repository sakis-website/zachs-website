document.addEventListener("DOMContentLoaded", () => {
  const FALLBACK_DATA = {
    profile: {
      featuredYoutubeId: "FatvvQzEl3o",
      epkPdfUrl: "assets/epk/epk.pdf",
      bloggerUrl: "https://sakis-zachariades.blogspot.com/",
      shortBio:
        "Sakis Zachariades is a professional guitarist, composer and music educator based in Thessaloniki, Greece. With more than four decades of experience in performing, recording and teaching, his musical identity is rooted in Jazz Rock Fusion, combining strong melodic expression, improvisation, contemporary guitar sounds and dynamic instrumental compositions.",
      fullBio: [
        "Born in 1968 in Thessaloniki, Greece, Sakis Zachariades has been involved in music for more than four decades, developing a personal musical language shaped by rock, jazz, fusion and contemporary instrumental music.",
        "He attended the Guitar Institute of Technology (GIT) at Musicians Institute in Los Angeles, studying alongside distinguished guitarists and educators including Scott Henderson, Frank Gambale, Joe Diorio and Ron Eschete.",
        "His live career encompasses approximately 50 performances per year across Greece and Europe at major venues such as Thessaloniki Concert Hall, Lycabettus Theatre, Technopolis and Kyttaro Club, as well as large-scale productions including Disney 100 Celebration and Fame: The Musical. He is also a long-standing member of Mora sti Fotia.",
        "His recording and collaborative work includes international figures such as Mike Stern, Ken Serio and Brian Charette."
      ]
    },
    discography: [
      {
        title: "ALIA",
        year: "January 2026",
        description:
          "Latest studio release exploring modern jazz-rock fusion, lyrical electric guitar phrasing, and intricate harmonic textures.",
        cover: "assets/photos/cover-alia.jpg",
        listenUrl: "https://album.link/ALIA",
        spotifyUrl: "https://open.spotify.com/artist/1heDKtnGbnB1O95ajdZuwI",
        youtubeUrl: "https://www.youtube.com/@sakiszachariades"
      },
      {
        title: "End of Silence",
        year: "2023",
        description:
          "Atmospheric contemporary instrumental compositions balancing dynamic rock energy with modal jazz improvisation.",
        cover: "assets/photos/cover-end-of-silence.jpg",
        listenUrl: "https://open.spotify.com/artist/1heDKtnGbnB1O95ajdZuwI",
        spotifyUrl: "https://open.spotify.com/artist/1heDKtnGbnB1O95ajdZuwI",
        youtubeUrl: "https://www.youtube.com/@sakiszachariades"
      },
      {
        title: "Navigator",
        year: "2019",
        description:
          "A melodic fusion journey blending complex rhythmic grooves with expressive contemporary guitar tones.",
        cover: "assets/photos/cover-navigator.jpg",
        listenUrl: "https://open.spotify.com/artist/1heDKtnGbnB1O95ajdZuwI",
        spotifyUrl: "https://open.spotify.com/artist/1heDKtnGbnB1O95ajdZuwI",
        youtubeUrl: "https://www.youtube.com/@sakiszachariades"
      },
      {
        title: "Soundays",
        year: "2014",
        description:
          "Ensemble-driven jazz fusion album highlighting tight quartet interplay, funk-infused grooves, and extended solos.",
        cover: "assets/photos/cover-soundays.jpg",
        listenUrl: "https://open.spotify.com/artist/1heDKtnGbnB1O95ajdZuwI",
        spotifyUrl: "https://open.spotify.com/artist/1heDKtnGbnB1O95ajdZuwI",
        youtubeUrl: "https://youtu.be/sH3ouONykOA"
      },
      {
        title: "It All Sounds Greek to Me",
        year: "2008",
        description:
          "Debut personal album merging Western jazz-rock fusion traditions with subtle Eastern Mediterranean rhythmic nuances.",
        cover: "assets/photos/cover-greek.jpg",
        listenUrl: "https://open.spotify.com/artist/1heDKtnGbnB1O95ajdZuwI",
        spotifyUrl: "https://open.spotify.com/artist/1heDKtnGbnB1O95ajdZuwI",
        youtubeUrl: "https://www.youtube.com/@sakiszachariades"
      }
    ],
    videos: [
      {
        id: "FatvvQzEl3o",
        title: "Sakis Zachariades – Featured Video",
        category: "Jazz Fusion Guitar"
      },
      {
        id: "sH3ouONykOA",
        title: "Soundays – Live Performance",
        category: "Live Performances"
      }
    ],
    gallery: [
      { src: "assets/photos/SAKIS.jpg", caption: "Sakis Zachariades", category: "Live" },
      { src: "assets/photos/technopolis.jpg", caption: "Stage Guitar Solo", category: "Live" },
      { src: "assets/photos/SAKIS STUD.jpg", caption: "Studio Session", category: "Studio" }
    ],
    liveProject: {
      title: "Sakis Zachariades Jazz Fusion Quartet",
      lineup: "Electric Guitar • Keyboards • Electric Bass • Drums",
      description:
        "Original compositions from ALIA, End of Silence, Navigator, and Soundays performed live for festivals, concert halls, and music clubs.",
      highlights: [
        "~50 live performances per year across Greece and Europe",
        "Thessaloniki Concert Hall, Lycabettus Theatre, Technopolis & Kyttaro Club",
        "Collaborations with Mike Stern, Ken Serio & Brian Charette",
        "Disney 100 Celebration & Fame: The Musical"
      ]
    },
    press: [
      {
        outlet: "JazzLatitude",
        title: "Sakis Zachariades: From Thessaloniki to the World of Jazz Fusion",
        date: "2026",
        excerpt:
          "A comprehensive feature exploring Sakis Zachariades' four-decade musical journey, from his studies at GIT in Los Angeles to his contemporary jazz-rock fusion recordings and latest album ALIA.",
        url: "https://jazzlatitude.com/sakis-zachariades-from-thessaloniki-to-the-world-of-jazz-fusion/"
      }
    ]
  };

  const ext = typeof SITE_DATA !== "undefined" && SITE_DATA ? SITE_DATA : {};
  const data = {
    profile: Object.assign({}, FALLBACK_DATA.profile, ext.profile || {}),
    discography:
      Array.isArray(ext.discography) && ext.discography.length
        ? ext.discography
        : FALLBACK_DATA.discography,
    videos:
      Array.isArray(ext.videos) && ext.videos.length ? ext.videos : FALLBACK_DATA.videos,
    gallery:
      Array.isArray(ext.gallery) && ext.gallery.length
        ? ext.gallery
        : FALLBACK_DATA.gallery,
    liveProject: Object.assign({}, FALLBACK_DATA.liveProject, ext.liveProject || {}),
    press: Array.isArray(ext.press) && ext.press.length ? ext.press : FALLBACK_DATA.press
  };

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

  // Hero & Bio
  try {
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
  } catch (e) {}

  // Discography
  try {
    const discoGrid = document.getElementById("discography-grid");
    if (discoGrid && Array.isArray(data.discography)) {
      discoGrid.innerHTML = "";
      data.discography.forEach((album) => {
        const card = document.createElement("article");
        card.className =
          "bg-[#12161f] border border-white/10 rounded-xl overflow-hidden flex flex-col min-w-0";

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
        card.className =
          "bg-[#12161f] border border-white/10 rounded-xl p-3 space-y-3 min-w-0";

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
          b.className =
            "video-filter-btn px-4 py-1.5 rounded-full text-xs bg-white/10 text-slate-200";
        });
        btn.className =
          "video-filter-btn px-4 py-1.5 rounded-full text-xs bg-amber-500 text-black font-semibold";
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
        card.className =
          "group bg-[#12161f] border border-white/10 rounded-xl overflow-hidden cursor-pointer min-w-0";

        const img = document.createElement("img");
        img.src = item.src || "";
        img.alt = item.caption || "Gallery photo";
        img.className =
          "w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-300";

        const cap = document.createElement("p");
        cap.className = "p-3 text-xs text-slate-300 truncate";
        cap.textContent = item.caption || "";

        card.appendChild(img);
        card.appendChild(cap);

        card.addEventListener("click", () => {
          if (typeof window.openLightbox === "function") {
            window.openLightbox(item.src || "", item.caption || "");
          }
        });

        galleryGrid.appendChild(card);
      });
    }
  } catch (e) {}

  // Live texts & highlights
  try {
    const lp = data.liveProject;
    if (lp) {
      const liveTitle = document.getElementById("live-title");
      const liveLineup = document.getElementById("live-lineup");
      const liveDesc = document.getElementById("live-desc");
      const liveHighlights = document.getElementById("live-highlights");

      if (liveTitle && lp.title) liveTitle.textContent = lp.title;
      if (liveLineup && lp.lineup) liveLineup.textContent = lp.lineup;
      if (liveDesc && lp.description) liveDesc.textContent = lp.description;

      if (liveHighlights && Array.isArray(lp.highlights)) {
        liveHighlights.innerHTML = "";
        lp.highlights.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          liveHighlights.appendChild(li);
        });
      }
    }
  } catch (e) {}

  // Press
  try {
    const pressGrid = document.getElementById("press-grid");
    if (pressGrid && Array.isArray(data.press)) {
      pressGrid.innerHTML = "";
      data.press.forEach((item) => {
        const card = document.createElement("article");
        card.className =
          "bg-[#12161f] border border-white/10 rounded-xl p-6 space-y-3 min-w-0";

        const meta = document.createElement("p");
        meta.className = "text-xs uppercase tracking-wider text-amber-400";
        meta.textContent = `${item.outlet || "Press"} • ${item.date || ""}`;

        const title = document.createElement("h3");
        title.className = "font-display text-xl font-bold text-white break-words";
        title.textContent = item.title || "";

        const excerpt = document.createElement("p");
        excerpt.className = "text-sm text-slate-300 leading-relaxed";
        excerpt.textContent = item.excerpt || "";

        card.appendChild(meta);
        card.appendChild(title);
        card.appendChild(excerpt);

        if (item.url) {
          const link = document.createElement("a");
          link.href = item.url;
          link.target = "_blank";
          link.rel = "noopener";
          link.className = "inline-block text-sm text-amber-400 underline pt-1";
          link.textContent = "Read Feature →";
          card.appendChild(link);
        }

        pressGrid.appendChild(card);
      });
    }
  } catch (e) {}
});
