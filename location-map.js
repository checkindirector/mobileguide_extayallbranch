"use strict";

(() => {
  // Percentages are projected onto the 480 × 316 city outlines in assets/.
  const cities = {
    서울: {
      outline: "assets/map-seoul.svg",
      markers: [
        {id: "downtown", label: "동대문·종로·도심", short: "도심", x: 53.97, y: 49.37,
          stays: ["dongdaemun", "jongno", "anotherhouse", "chungmuro", "nemo", "sai"]},
        {id: "yeonnam", label: "연남", x: 40.73, y: 50.59, stays: ["yeonnam"]},
        {id: "haebangchon", label: "해방촌", x: 51.95, y: 59.1, stays: ["haebangchon"]},
        {id: "cheongnyangni", label: "청량리·제기", x: 61.17, y: 43.6,
          stays: ["cheongnyangni", "mellow", "naru"]},
        {id: "samsung", label: "삼성", x: 65.3, y: 66.71, stays: ["nearblue"]},
        {id: "bulgwang", label: "불광", x: 43.86, y: 32.2, stays: ["bulgwang"]}
      ]
    },
    부산: {
      outline: "assets/map-busan.svg",
      markers: [
        {id: "jeonpo", label: "전포", x: 52.57, y: 55.87, stays: ["jeonpo"]}
      ]
    }
  };

  window.initExtayLocationMap = (branches, showStays) => {
    const section = document.querySelector(".locations");
    const outline = section.querySelector(".location-outline");
    const pins = section.querySelector(".location-pins");
    const tabs = section.querySelectorAll("[data-city]");
    const results = section.querySelector(".location-results p");
    const reset = section.querySelector(".location-reset");
    const staysByCity = new Map();
    let activeCity;
    let selected;

    function showResults(marker) {
      selected = marker;
      const local = staysByCity.get(activeCity);
      const matches = marker ? local.filter(stay => marker.stays.includes(stay.id)) : local;
      results.textContent = `${marker?.label || activeCity} · ${matches.length}곳`;
      reset.hidden = !marker;
      for (const button of pins.children) {
        button.setAttribute("aria-pressed", String(button.dataset.marker === marker?.id));
      }
      showStays(new Set(matches.map(stay => stay.id)));
    }

    function cityPin(marker, local) {
      const mapped = local.filter(stay => marker.stays.includes(stay.id));
      if (!mapped.length) return null;
      const upcoming = mapped.every(stay => stay.status === "coming-soon");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "location-pin";
      button.dataset.marker = marker.id;
      button.toggleAttribute("data-upcoming", upcoming);
      button.style.setProperty("--x", marker.x + "%");
      button.style.setProperty("--y", marker.y + "%");
      button.setAttribute("aria-controls", "stays");
      button.setAttribute("aria-label", `${marker.label} ${mapped.length}곳${upcoming ? " 오픈 예정" : ""}`);

      const dot = document.createElement("span");
      dot.className = "location-dot";
      dot.textContent = mapped.length > 1 ? String(mapped.length) : "•";
      dot.setAttribute("aria-hidden", "true");
      const tag = document.createElement("span");
      tag.className = "location-tag";
      tag.textContent = marker.short || marker.label;
      tag.setAttribute("aria-hidden", "true");
      button.append(dot, tag);
      button.addEventListener("click", () => showResults(selected === marker ? null : marker));
      return button;
    }

    function setCity(city) {
      if (activeCity !== city) {
        activeCity = city;
        const {outline: image, markers} = cities[city];
        outline.src = image;
        const cityPins = markers.map(marker => cityPin(marker, staysByCity.get(city))).filter(Boolean);
        pins.replaceChildren(...cityPins);
        for (const tab of tabs) {
          tab.setAttribute("aria-pressed", String(tab.dataset.city === city));
        }
      }
      showResults();
    }

    for (const tab of tabs) {
      const city = tab.dataset.city;
      const local = branches.filter(stay => stay.region.split(" · ")[0] === city);
      staysByCity.set(city, local);
      tab.querySelector("span").textContent = local.length + "곳";
      tab.addEventListener("click", () => setCity(city));
    }
    reset.addEventListener("click", () => {
      pins.querySelector('[aria-pressed="true"]')?.focus({preventScroll: true});
      showResults();
    });
    setCity(tabs[0].dataset.city);
    section.hidden = false;
  };
})();
