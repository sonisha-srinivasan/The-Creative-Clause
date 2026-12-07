/* =====================================================
   main.js: interactive features for The Creative Clause
   Each block says which course topics it uses
   (Module 6: JavaScript, Module 7: DOM).
   ===================================================== */
{
  document.documentElement.classList.add("has-js");

  /* ---------- DATA: workshops ----------
     Arrays of objects (M6 C18-C22). To add content, add an entry. */
  const workshops = [
    {
      date: "2026-10-09",
      when: "Friday, 9 October 2026, 5 to 6:30 pm",
      place: "ARDS, Bangalore",
      title: "Debunking Music Industry Myths",
      sub: "What to keep in mind before you sign your next deal?",
      teaser: "An evening with artists, aspiring artists and law students, busting common myths about music, copyright and contracts through games and activities. Everyone left with a cheat sheet.",
      who: "Artists, aspiring artists and law students",
      /* every photo of the workshop; the first is the cover */
      photos: [
        { src: "images/workshops/2026-10-group.jpg", alt: "Participants holding their cheat sheets at the end of the workshop", caption: "Everyone left with a cheat sheet" },
        { src: "images/workshops/2026-10-slide.jpg", alt: "Laptop showing the opening slide: Debunking Music Industry Myths, what to keep in mind before you sign your next deal?", caption: "The opening slide" }
      ],
      topics: [
        "Who owns a song, and why using even a few seconds of someone else’s music usually needs permission",
        "Moral rights, including the right to be credited for your work",
        "Why written records matter, and the parts of a contract to check before signing: payment, ownership and termination",
        "Talking about royalties and ownership before you collaborate"
      ],
      quote: "I learned that discussing royalties and ownership clearly before collaborating can help protect my rights as an artist.",
      quoteBy: "Priyal, participant"
    }
  ];

  /* small helper: find one element (M7 C02-C03) */
  const $ = (sel) => document.querySelector(sel);

  /* ---------- build workshop cards from the data ----------
     loop + conditional + template literal + innerHTML (M6 C10, C15, C23; M7 C08) */
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const upcoming = [];
  const past = [];
  for (const ws of workshops) {
    const day = new Date(ws.date + "T00:00:00");
    if (day >= today) { upcoming.push(ws); } else { past.push(ws); }
  }

  function cardHTML(ws) {
    const topicItems = ws.topics.map((t) => `<li>${t}</li>`).join("");
    const figures = ws.photos.map((ph) => `<figure><img src="${ph.src}" alt="${ph.alt}" width="900" height="1200" loading="lazy"><figcaption>${ph.caption}</figcaption></figure>`).join("");
    return `
      <details class="ws-card" name="workshop">
        <summary>
          <span class="ws-cover-wrap">
            <img class="ws-cover" src="${ws.photos[0].src}" alt="${ws.photos[0].alt}" width="900" height="1200" loading="lazy">
            ${ws.photos[1] ? `<img class="ws-cover ws-cover-alt" src="${ws.photos[1].src}" alt="" width="900" height="1200" loading="lazy">` : ""}
            ${ws.photos.length > 1 ? `<span class="ws-photo-count">${ws.photos.length} photos</span>` : ""}
          </span>
          <span class="ws-info">
            <span class="ws-date">${ws.when.split(",")[1].trim()} · ${ws.place}</span>
            <span class="ws-title">${ws.title}</span>
            <span class="ws-sub">${ws.sub}</span>
            <span class="ws-teaser">${ws.teaser}</span>
            <span class="ws-more" aria-hidden="true"></span>
          </span>
        </summary>
        <div class="ws-body">
          <dl class="ws-facts"><dt>When</dt><dd>${ws.when}</dd><dt>Where</dt><dd>${ws.place}</dd><dt>Who came</dt><dd>${ws.who}</dd></dl>
          <h4>What we covered</h4>
          <ul class="ws-list">${topicItems}</ul>
          <h4>Inside the room</h4>
          <div class="ws-gallery-wrap">
            <div class="ws-gallery" tabindex="0" aria-label="Photos from the workshop">${figures}</div>
            <div class="ws-gallery-nav">
              <button class="button soft" type="button" data-dir="-1" aria-label="Previous photo">←</button>
              <button class="button soft" type="button" data-dir="1" aria-label="Next photo">→</button>
            </div>
          </div>
          <h4>From a participant</h4>
          <blockquote class="ws-quote">“${ws.quote}”<cite>${ws.quoteBy}</cite></blockquote>
        </div>
      </details>`;
  }

  $("#ws-past").innerHTML = past.map(cardHTML).join("");
  $("#ws-upcoming").innerHTML = upcoming.length === 0
    ? `<div class="ws-upcoming"><p>Nothing scheduled right now. Join the community to hear about the next one first.</p>
       <a class="button" href="https://chat.whatsapp.com/ItqsjZlFErO9KshktK00V4" target="_blank" rel="noopener">Join on WhatsApp ↗</a></div>`
    : `<div class="ws-past">${upcoming.map(cardHTML).join("")}</div>`;

  /* ---------- photo row inside each workshop card ----------
     buttons and arrow keys move one photo at a time (M7 C09-C10) */
  document.querySelectorAll(".ws-gallery-wrap").forEach((wrap) => {
    const row = wrap.querySelector(".ws-gallery");
    const move = (dir) => row.scrollBy({ left: dir * row.clientWidth * 0.8, behavior: "smooth" });
    wrap.querySelectorAll("[data-dir]").forEach((btn) => btn.addEventListener("click", () => move(Number(btn.dataset.dir))));
    const nav = wrap.querySelector(".ws-gallery-nav");
    const checkNav = () => { nav.hidden = row.scrollWidth <= row.clientWidth + 4; };
    new ResizeObserver(checkNav).observe(row);
    row.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); move(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); }
    });
  });

  /* ---------- community themes pop up as speech bubbles ----------
     once when the box scrolls into view, and again on hovering the WhatsApp button */
  const talkBox = $(".community-box");
  function talk() { talkBox.classList.remove("talk"); void talkBox.offsetWidth; talkBox.classList.add("talk"); }
  if (talkBox) {
    talkBox.classList.add("quiet");
    if ("IntersectionObserver" in window) {
      const talkObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) { talk(); talkObserver.disconnect(); }
      }, { threshold: 0.5 });
      talkObserver.observe(talkBox);
    } else { talk(); }
    const joinBtn = talkBox.querySelector(".button");
    joinBtn.addEventListener("mouseenter", talk);
    joinBtn.addEventListener("focus", talk);
  }

  /* ---------- phone menu button ---------- */
  const menuBtn = $(".menu-toggle");
  const nav = $("#main-menu");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? "Close" : "Menu";
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.textContent = "Menu"; }
  });

  /* ---------- dark mode switch ---------- */
  const themeBtn = $(".theme-toggle");
  function setDark(on) {
    document.documentElement.classList.toggle("dark", on);
    themeBtn.setAttribute("aria-pressed", on);
    themeBtn.textContent = on ? "Light mode" : "Dark mode";
    try { localStorage.setItem("cc-theme", on ? "dark" : "light"); } catch (e) { /* storage off: fine */ }
  }
  let saved = null;
  try { saved = localStorage.getItem("cc-theme"); } catch (e) { /* ignore */ }
  setDark(saved === "dark");
  themeBtn.addEventListener("click", () => setDark(!document.documentElement.classList.contains("dark")));

}
