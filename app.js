(function () {
  const site = window.SITE;
  if (!site) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function text(el, value) {
    if (el) el.textContent = value || "";
  }

  function isLiveUrl(url) {
    return typeof url === "string" && /^https?:\/\//i.test(url.trim());
  }

  function setMeta() {
    if (site.meta?.title) document.title = site.meta.title;
    const desc = $('meta[name="description"]');
    if (desc && site.meta?.description) desc.setAttribute("content", site.meta.description);
  }

  function renderNav() {
    const nav = $("[data-nav]");
    if (!nav) return;
    nav.innerHTML = "";
    (site.nav || []).forEach((item) => {
      const a = document.createElement("a");
      a.href = "#" + item.id;
      a.textContent = item.label;
      nav.appendChild(a);
    });
  }

  function renderHero() {
    const hero = site.hero || {};
    text($("[data-hero-kicker]"), hero.kicker);
    text($("[data-hero-name]"), hero.name);
    text($("[data-hero-role]"), hero.role);
    text($("[data-hero-location]"), hero.location);
    text($("[data-hero-intro]"), hero.intro);
    const primary = $("[data-hero-primary]");
    const secondary = $("[data-hero-secondary]");
    if (primary && hero.primaryCta) {
      primary.textContent = hero.primaryCta.label;
      primary.href = hero.primaryCta.href;
    }
    if (secondary && hero.secondaryCta) {
      secondary.textContent = hero.secondaryCta.label;
      secondary.href = hero.secondaryCta.href;
    }
    const brand = $("[data-brand]");
    if (brand && hero.name) {
      brand.setAttribute("aria-label", hero.name + " — home");
    }
  }

  function renderMarquee() {
    const track = $("[data-marquee]");
    const genres = site.about?.genres || [];
    if (!track || !genres.length) return;
    const doubled = genres.concat(genres);
    track.innerHTML = "";
    doubled.forEach((genre) => {
      const span = document.createElement("span");
      span.textContent = genre;
      track.appendChild(span);
    });
  }

  function renderAbout() {
    const about = site.about || {};
    text($("[data-about-heading]"), about.heading);
    text($("[data-about-lead]"), about.lead);
    const copy = $("[data-about-copy]");
    if (copy) {
      copy.innerHTML = "";
      (about.paragraphs || []).forEach((paragraph) => {
        const p = document.createElement("p");
        p.textContent = paragraph;
        copy.appendChild(p);
      });
    }
    const facts = $("[data-about-facts]");
    if (facts) {
      facts.innerHTML = "";
      (about.facts || []).forEach((fact) => {
        const wrap = document.createElement("div");
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = fact.label;
        dd.textContent = fact.value;
        wrap.append(dt, dd);
        facts.appendChild(wrap);
      });
    }
    const genres = $("[data-about-genres]");
    if (genres) {
      genres.innerHTML = "";
      (about.genres || []).forEach((genre) => {
        const li = document.createElement("li");
        li.textContent = genre;
        genres.appendChild(li);
      });
    }
  }

  function renderSkills() {
    const skills = site.skills || {};
    text($("[data-skills-heading]"), skills.heading);
    text($("[data-skills-lead]"), skills.lead);
    const grid = $("[data-skills-grid]");
    if (!grid) return;
    grid.innerHTML = "";
    (skills.groups || []).forEach((group) => {
      const card = document.createElement("article");
      card.className = "skill-card";
      const h3 = document.createElement("h3");
      h3.textContent = group.title;
      const list = document.createElement("ul");
      list.className = "skill-list";
      (group.items || []).forEach((item) => {
        const li = document.createElement("li");
        li.className = "skill-chip";
        li.textContent = item;
        list.appendChild(li);
      });
      card.append(h3, list);
      grid.appendChild(card);
    });
  }

  function renderWork() {
    const work = site.work || {};
    text($("[data-work-heading]"), work.heading);
    text($("[data-work-lead]"), work.lead);
    const grid = $("[data-work-grid]");
    if (!grid) return;
    grid.innerHTML = "";
    (work.items || [])
      .filter((item) => isLiveUrl(item.url))
      .forEach((item) => {
        const card = document.createElement("a");
        card.className = "card";
        card.href = item.url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
        const kind = document.createElement("p");
        kind.className = "card-kind";
        kind.textContent = item.kind;
        const title = document.createElement("h3");
        title.textContent = item.title;
        const summary = document.createElement("p");
        summary.textContent = item.summary;
        const cta = document.createElement("span");
        cta.className = "card-cta";
        cta.textContent = item.cta || "Open";
        card.append(kind, title, summary, cta);
        grid.appendChild(card);
      });
  }

  function renderWriting() {
    const writing = site.writing || {};
    text($("[data-writing-heading]"), writing.heading);
    text($("[data-writing-title]"), writing.emptyTitle);
    text($("[data-writing-body]"), writing.emptyBody);
  }

  function renderContact() {
    const contact = site.contact || {};
    text($("[data-contact-heading]"), contact.heading);
    text($("[data-contact-lead]"), contact.lead);
    const actions = $("[data-contact-actions]");
    if (!actions) return;
    actions.innerHTML = "";

    if (contact.email && /\S+@\S+\.\S+/.test(contact.email)) {
      const mail = document.createElement("a");
      mail.className = "btn btn-primary";
      mail.href = "mailto:" + contact.email;
      mail.textContent = "Email Matthew";
      actions.appendChild(mail);
    }

    if (isLiveUrl(contact.linkedin)) {
      const li = document.createElement("a");
      li.className = contact.email ? "btn btn-ghost" : "btn btn-primary";
      li.href = contact.linkedin;
      li.target = "_blank";
      li.rel = "noopener noreferrer";
      li.textContent = contact.linkedinLabel || "LinkedIn";
      actions.appendChild(li);
    }

    if (isLiveUrl(contact.youtube)) {
      const yt = document.createElement("a");
      yt.className = "btn btn-ghost";
      yt.href = contact.youtube;
      yt.target = "_blank";
      yt.rel = "noopener noreferrer";
      yt.textContent = "YouTube";
      actions.appendChild(yt);
    }

    if (isLiveUrl(contact.soundcloud)) {
      const sc = document.createElement("a");
      sc.className = "btn btn-ghost";
      sc.href = contact.soundcloud;
      sc.target = "_blank";
      sc.rel = "noopener noreferrer";
      sc.textContent = "SoundCloud";
      actions.appendChild(sc);
    }

    if (!contact.email && contact.emailPlaceholderNote) {
      const note = document.createElement("p");
      note.className = "contact-note";
      note.textContent = contact.emailPlaceholderNote;
      actions.appendChild(note);
    }
  }

  function renderFooter() {
    text($("[data-footer-note]"), site.footer?.note);
  }

  function setupNav() {
    const toggle = $("[data-nav-toggle]");
    const nav = $("[data-nav]");
    if (!toggle || !nav) return;

    function close() {
      setOpen(false);
    }

    const label = toggle.querySelector(".nav-toggle-label") || toggle;

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      label.textContent = open ? "Close" : "Menu";
    }

    toggle.addEventListener("click", () => {
      setOpen(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) close();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
  }

  function setupActiveNav() {
    const links = $$("[data-nav] a");
    const sections = links
      .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || !sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => {
            const current = link.getAttribute("href") === "#" + entry.target.id;
            if (current) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  setMeta();
  renderNav();
  renderHero();
  renderMarquee();
  renderAbout();
  renderSkills();
  renderWork();
  renderWriting();
  renderContact();
  renderFooter();
  setupNav();
  setupActiveNav();
})();
