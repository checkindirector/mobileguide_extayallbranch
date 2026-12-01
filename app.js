"use strict";
(() => {
  const list = document.getElementById("branch-list");
  const collectionList = document.getElementById("collection-list");
  const featuredStay = document.getElementById("featured-stay");
  const branches = (window.EXTAY_BRANCHES || []).filter(branch => branch.visible !== false);
  const providers = {
    booking: {name: "부킹닷컴", english: "Booking.com", mark: "B.", domain: "booking.com"},
    agoda: {name: "아고다", english: "Agoda", mark: "a", domain: "agoda.com"},
    trip: {name: "트립닷컴", english: "Trip.com", mark: "T", domain: "trip.com"},
    airbnb: {name: "에어비앤비", english: "Airbnb", mark: "A", domain: "airbnb.co.kr"}
  };
  const dialog = document.getElementById("booking-dialog");
  const options = document.getElementById("booking-options");
  let lastTrigger;
  const make = (tag, className, text) => { const e = document.createElement(tag); if (className) e.className = className; if (text) e.textContent = text; return e; };
  function validUrl(value) { try { const u = new URL(value); return u.protocol === "https:" ? u.href : null; } catch { return null; } }
  function link(label, value, className) {
    const url = validUrl(value); if (!url) return null;
    const a = make("a", className, label); a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; a.setAttribute("aria-label", `${label} (새 창)`); return a;
  }
  function bookingLinks(branch) {
    return (branch.bookingLinks || []).filter(item => {
      const provider = providers[item.provider];
      const value = validUrl(item.url);
      if (!provider || !value) return false;
      const host = new URL(value).hostname;
      const domains = item.provider === "airbnb" ? ["airbnb.co.kr", "airbnb.com"] : [provider.domain];
      return domains.some(domain => host === domain || host.endsWith(`.${domain}`));
    });
  }
  function openBooking(branch, links, trigger) {
    lastTrigger = trigger;
    document.getElementById("booking-title").textContent = branch.name;
    options.replaceChildren();
    for (const item of links) {
      const provider = providers[item.provider];
      const row = link("", item.url, "booking-option");
      row.setAttribute("aria-label", `${branch.name} ${provider.name} 예약하기 (새 창)`);
      const mark = make("span", `provider-mark provider-${item.provider}`, provider.mark);
      mark.setAttribute("aria-hidden", "true");
      const label = make("span", "provider-label");
      label.append(make("strong", "", provider.name), make("span", "", provider.english));
      const arrow = make("span", "provider-arrow", "↗"); arrow.setAttribute("aria-hidden", "true");
      row.append(mark, label, arrow); options.append(row);
    }
    dialog.showModal();
    document.body.classList.add("booking-open");
  }
  dialog.querySelector(".booking-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    document.body.classList.remove("booking-open");
    lastTrigger?.focus({preventScroll: true});
  });
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  function addActionArrow(action) {
    const arrow = make("span", "action-arrow", "↗");
    arrow.setAttribute("aria-hidden", "true");
    action.append(arrow);
  }

  function stayCard(b, titleTag) {
    const upcoming = b.status === "coming-soon";
    const card = make("article", "branch");
    card.id = `stay-${b.id}`;
    if (upcoming) card.classList.add("branch-upcoming");

    const main = make("div", "branch-main");
    let image;
    if (b.image) {
      image = make("img", "branch-image");
      image.alt = b.imageAlt || b.name;
      image.loading = "lazy";
      image.decoding = "async";
      image.src = b.image;
    } else {
      image = make("span", "branch-image monogram", b.monogram);
      if (!b.monogram) image.classList.add("monogram-brand");
      image.setAttribute("aria-hidden", "true");
    }
    const caption = make("div", "branch-caption");
    caption.append(make("span", "branch-region", b.region), make(titleTag, "branch-title", b.name));
    if (upcoming) {
      const opening = make("p", "opening-date");
      const month = make("time", "", b.openingLabel);
      month.dateTime = b.openingMonth;
      opening.append(month, " 오픈 예정");
      caption.append(opening);
    } else if (b.description) {
      caption.append(make("p", "branch-description", b.description));
    }
    main.append(image, caption);

    const actions = make("div", "branch-actions");
    const links = upcoming ? [] : bookingLinks(b);
    const bookingLabel = links.length || upcoming ? "예약하기" : "예약 링크 준비 중";
    const button = make("button", "action primary", bookingLabel);
    button.type = "button";
    button.disabled = !links.length;
    button.setAttribute("aria-label", `${b.name} ${bookingLabel}`);
    if (links.length) {
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-controls", "booking-dialog");
      addActionArrow(button);
      button.addEventListener("click", () => openBooking(b, links, button));
    }
    actions.append(button);

    const branchPage = link("홈페이지 바로가기", b.branchUrl || b.sourceUrl, "action secondary");
    if (branchPage) {
      branchPage.setAttribute("aria-label", `${b.name} 홈페이지 바로가기 (새 창)`);
      addActionArrow(branchPage);
      actions.append(branchPage);
    }
    card.append(main, actions);
    return card;
  }

  const lead = branches.find(branch => branch.featureImage && branch.status !== "coming-soon");
  if (lead) {
    const image = featuredStay.querySelector("img");
    image.alt = lead.featureImageAlt || lead.name;
    image.src = lead.featureImage;
    featuredStay.querySelector(".featured-name").textContent = lead.name;
    featuredStay.hidden = false;
  }

  const cityLinks = document.querySelector(".city-links");
  const cityIds = new Map([["서울", "seoul"], ["부산", "busan"]]);
  const cityGrids = new Map();
  for (const branch of branches) {
    if (branch.group === "collection") {
      collectionList.append(stayCard(branch, "h3"));
      continue;
    }
    const city = branch.region.split(" · ")[0];
    if (!cityGrids.has(city)) {
      const section = make("section", "city-stays");
      section.id = cityIds.get(city) || `stays-${city}`;
      section.tabIndex = -1;
      const heading = make("h3", "city-title", city);
      heading.id = `${section.id}-title`;
      section.setAttribute("aria-labelledby", heading.id);
      const grid = make("div", "branch-grid");
      cityGrids.set(city, grid);
      section.append(heading);
      const map = document.getElementById(`${section.id}-map-template`);
      if (map) section.append(map.content.cloneNode(true));
      section.append(grid);
      list.append(section);

      const cityLink = make("a", "city-link", city);
      cityLink.href = `#${section.id}`;
      cityLinks.append(cityLink);
    }
    cityGrids.get(city).append(stayCard(branch, "h4"));
  }
  if (!list.children.length) list.append(make("p", "empty-message", "지점 안내를 준비하고 있습니다."));

  cityLinks.hidden = !cityGrids.size;
  const busan = cityGrids.get("부산");
  if (busan?.children.length === 1 && busan.firstElementChild.id === "stay-jeonpo") {
    document.getElementById("busan-title").textContent = "부산 전포";
  }

  const initialHash = window.location.hash;
  const destination = initialHash && document.getElementById(initialHash.slice(1));
  if (destination && (list.contains(destination) || destination === collectionList.parentElement)) {
    window.addEventListener("load", () => {
      if (window.location.hash === initialHash) destination.scrollIntoView();
    }, {once: true});
  }

})();
