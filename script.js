(function () {
  const $ = (id) => document.getElementById(id);
  if (typeof PORTFOLIO === "undefined") {
    $("name").textContent = "data.js me galti hai";
    $("intro").textContent = "Check karein ki koi comma, quote ya bracket hata to nahi.";
    return;
  }
  const d = PORTFOLIO;
  const el = (tag, text, cls) => {
    const e = document.createElement(tag);
    if (text) e.textContent = text;
    if (cls) e.className = cls;
    return e;
  };

  document.title = d.name + " | Portfolio";
  $("brand").textContent = d.name;
  $("name").textContent = d.name;
  $("intro").textContent = d.intro;
  $("aboutText").textContent = d.about;
  $("footer").textContent = "© " + new Date().getFullYear() + " " + d.name;
  $("initials").textContent = d.name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");

  const photo = $("photo");
  photo.alt = d.name;
  photo.onerror = () => photo.remove();
  if (d.photo) photo.src = d.photo; else photo.remove();
  if (d.resume) { $("resume").href = d.resume; $("resume").hidden = false; }

  ["skills", "languages"].forEach((k) => (d[k] || []).forEach((s) => $(k).append(el("li", s))));

  (d.education || []).forEach((x) => {
    const li = el("li");
    li.append(el("h3", x.course), el("p", x.school), ...(x.year ? [el("p", x.year)] : []), el("strong", x.score));
    li.querySelector("h3").style.margin = "0";
    $("timeline").append(li);
  });

  const viewer = $("viewer");
  function documents(list, grid, section) {
    if (!list || !list.length) {
      $(section).hidden = true;
      document.querySelector('nav a[href="#' + section + '"]').hidden = true;
      return;
    }
    list.forEach((x) => {
      const isPdf = /\.pdf$/i.test(x.file);
      const card = el(isPdf ? "a" : "button", "", "doc");
      const thumb = el("span", "", "thumb");
      if (isPdf) {
        card.href = x.file; card.target = "_blank"; card.rel = "noopener";
        thumb.append(el("span", "Open PDF"));
      } else {
        card.type = "button";
        const missing = el("span", "Upload " + x.file);
        const img = el("img");
        img.alt = x.title; img.loading = "lazy";
        let ok = true;
        img.onerror = () => { ok = false; img.remove(); };
        img.onload = () => { missing.hidden = true; };
        img.src = x.file;
        thumb.append(missing, img);
        card.onclick = () => {
          if (!ok) return;
          $("viewerImg").src = x.file;
          $("viewerImg").alt = x.title;
          $("viewerTitle").textContent = x.title;
          viewer.showModal();
        };
      }
      card.append(thumb, el("b", x.title), el("small", x.detail));
      $(grid).append(card);
    });
  }
  documents(d.marksheets, "marksheetGrid", "marksheets");
  documents(d.certificates, "certificateGrid", "certificates");

  $("close").onclick = () => viewer.close();
  viewer.onclick = (e) => { if (e.target === viewer) viewer.close(); };

  const c = d.contact || {};
  [["Email", c.email, "mailto:"], ["Phone", c.phone, "tel:"], ["Location", c.location, null],
   ["GitHub", c.github, ""], ["LinkedIn", c.linkedin, ""]].forEach(([label, value, prefix]) => {
    if (!value) return;
    const li = el("li", label + ": ");
    if (prefix === null) li.append(value);
    else { const a = el("a", value); a.href = prefix + value; li.append(a); }
    $("contactList").append(li);
  });

  // Typing animation
  const roles = d.roles || [];
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still) $("typed").textContent = roles.join(", ");
  else if (roles.length) {
    let r = 0, n = 0, step = 1;
    (function type() {
      const word = roles[r % roles.length];
      n += step;
      $("typed").textContent = word.slice(0, n);
      let wait = step > 0 ? 90 : 45;
      if (n >= word.length) { step = -1; wait = 1600; }
      else if (n <= 0) { step = 1; r++; wait = 300; }
      setTimeout(type, wait);
    })();
  }

  // Scroll animations
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    const seen = new IntersectionObserver((items) => items.forEach((i) => {
      if (i.isIntersecting) { i.target.classList.add("show"); seen.unobserve(i.target); }
    }), { threshold: 0, rootMargin: "0px 0px -60px 0px" });
    document.querySelectorAll(".reveal").forEach((s) => seen.observe(s));
  }

  const links = [...document.querySelectorAll(".nav nav a")];
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    $("progress").style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";
    let current = "";
    document.querySelectorAll("main section").forEach((s) => {
      if (s.getBoundingClientRect().top < 160) current = s.id;
    });
    links.forEach((a) => a.classList.toggle("active", a.hash === "#" + current));
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
