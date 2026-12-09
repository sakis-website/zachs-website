document.addEventListener("DOMContentLoaded", () => {
const { profile, discography, videos, gallery, liveProject, press } = SITE_DATA;
  document.getElementById("hero-bio").textContent = profile.shortBio;
  document.getElementById("epk-short-bio").textContent = profile.shortBio;
  document.getElementById("hero-video").src = `https://www.youtube.com/embed/${profile.featuredYoutubeId}`;
  document.getElementById("blogger-btn").href = profile.bloggerUrl;
  document.getElementById("epk-download-btn").href = profile.epkPdfUrl;

  const bioContainer = document.getElementById("full-bio-container");
  profile.fullBio.forEach(text => {
    const p = document.createElement("p");
    p.textContent = text;
    bioContainer.appendChild(p);
  });

  const discoGrid = document.getElementById("discography-grid");
  discography.forEach(album => {
    discoGrid.innerHTML += `
      <div class="bg-[#12161f] border border-white/10 rounded-xl overflow-hidden flex flex-col justify-between">
        <div>
          <div class="aspect-square bg-slate-900 overflow-hidden">
            <img src="${album.cover}" alt="${album.title}" onerror="this.src='assets/photos/strandberg.jpg'" class="w-full h-full object-cover" />
          </div>
          <div class="p-6 space-y-2">
            <div class="text-xs text-amber-400 font-semibold uppercase">${album.year}</div>
            <h3 class="font-display text-xl font-bold text-white">${album.title}</h3>
            <p class="text-sm text-slate-400">${album.description}</p>
          </div>
        </div>
        <div class="px-6 pb-6 flex flex-wrap gap-2 text-xs font-medium">
          <a href="${album.listenUrl}" target="_blank" class="px-3 py-1.5 bg-amber-500 text-black rounded">Listen</a>
          <a href="${album.spotifyUrl}" target="_blank" class="px-3 py-1.5 bg-white/10 text-white rounded">Spotify</a>
          <a href="${album.youtubeUrl}" target="_blank" class="px-3 py-1.5 bg-white/10 text-white rounded">YouTube</a>
        </div>
      </div>
    `;
  });

  const videosGrid = document.getElementById("videos-grid");
  function renderVideos(category = "All") {
    videosGrid.innerHTML = "";
    const list = category === "All" ? videos : videos.filter(v => v.category === category);
    list.forEach(v => {
      videosGrid.innerHTML += `
        <div class="bg-[#12161f] border border-white/10 rounded-xl overflow-hidden">
          <div class="aspect-video">
            <iframe class="w-full h-full" src="https://www.youtube.com/embed/${v.id}" title="${v.title}" frameborder="0" allowfullscreen loading="lazy"></iframe>
          </div>
          <div class="p-4 flex items-center justify-between">
            <h3 class="font-medium text-white text-sm">${v.title}</h3>
            <span class="text-xs text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded">${v.category}</span>
          </div>
        </div>
      `;
    });
  }
  renderVideos();

  document.querySelectorAll(".video-filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".video-filter-btn").forEach(b => {
        b.classList.remove("bg-amber-500", "text-black");
        b.classList.add("bg-white/10", "text-slate-300");
      });
      btn.classList.add("bg-amber-500", "text-black");
      btn.classList.remove("bg-white/10", "text-slate-300");
      renderVideos(btn.dataset.cat);
    });
  });

  const galleryGrid = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");

  gallery.forEach(photo => {
    const div = document.createElement("div");
    div.className = "cursor-pointer overflow-hidden rounded-xl border border-white/10 aspect-[4/3]";
    div.innerHTML = `<img src="${photo.src}" alt="${photo.caption}" class="w-full h-full object-cover" />`;
    div.addEventListener("click", () => {
      lightboxImg.src = photo.src;
      lightboxCaption.textContent = photo.caption;
      lightbox.classList.remove("hidden");
    });
    galleryGrid.appendChild(div);
  });

  document.getElementById("lightbox-close").addEventListener("click", () => lightbox.classList.add("hidden"));
  lightbox.addEventListener("click", e => { if (e.target === lightbox) lightbox.classList.add("hidden"); });

  document.getElementById("live-title").textContent = liveProject.title;
  document.getElementById("live-lineup").textContent = liveProject.lineup;
  document.getElementById("live-desc").textContent = liveProject.description;
  const ul = document.getElementById("live-highlights");
  liveProject.highlights.forEach(item => { ul.innerHTML += `<li>${item}</li>`; });

  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    document.getElementById("mobile-menu").classList.toggle("hidden");
  });
press: [
    {
      outlet: "JazzLatitude",
      title: "Sakis Zachariades: From Thessaloniki to the World of Jazz Fusion",
      date: "2026",
      excerpt: "A comprehensive feature exploring Sakis Zachariades' four-decade musical journey, from his studies at GIT in Los Angeles to his contemporary jazz-rock fusion recordings and latest album ALIA.",
      url: "https://jazzlatitude.com/sakis-zachariades-from-thessaloniki-to-the-world-of-jazz-fusion/"
    }
    // const pressGrid = document.getElementById("press-grid");
  if (pressGrid && press) {
    press.forEach(article => {
      pressGrid.innerHTML += `
        <div class="bg-[#12161f] border border-white/10 hover:border-amber-400/40 rounded-xl p-6 flex flex-col justify-between transition">
          <div class="space-y-3">
            <div class="flex items-center justify-between text-xs">
              <span class="text-amber-400 font-bold uppercase tracking-wider">${article.outlet}</span>
              <span class="text-slate-500">${article.date}</span>
            </div>
            <h3 class="font-display text-xl font-bold text-white leading-snug">“${article.title}”</h3>
            <p class="text-sm text-slate-400 leading-relaxed">${article.excerpt}</p>
          </div>
          <div class="pt-5">
            <a href="${article.url}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300">
              Read Full Feature →
            </a>
          </div>
        </div>
      `;
    });
  }Όποτε βγαίνει νέο άρθρο ή συνέντευξη, προσθέτεις εδώ ένα ίδιο μπλοκ!
  ]});
