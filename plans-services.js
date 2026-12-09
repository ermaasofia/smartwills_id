(() => {
  const isChinesePage = document.documentElement.lang.startsWith("zh");
  const viewSwitch = document.querySelector(".ps-view-switch");
  const viewToggle = document.querySelector("[data-view-toggle]");
  const viewButtons = Array.from(document.querySelectorAll("[data-view]"));
  const viewPanels = Array.from(document.querySelectorAll("[data-view-panel]"));
  const serviceButtons = Array.from(document.querySelectorAll("[data-service]"));
  const servicePanels = Array.from(document.querySelectorAll("[data-service-panel]"));
  const nationalityButtons = Array.from(document.querySelectorAll("[data-nationality]"));

  const planData = {
    malaysian: {
      title: "SmartWills Plan",
      intro: "Dirancang khusus bagi Warga Negara Indonesia yang menginginkan cara sederhana dan terstruktur untuk menyiapkan Surat Wasiat, menunjuk ahli waris, pelaksana wasiat, serta wali, dan memastikan keinginan Anda jelas untuk masa depan.",
      note: "Pewasiat, Pelaksana Wasiat, Wali, Saksi, dan Penerima Waris adalah Warga Negara Indonesia (WNI).\n[Diperlukan identitas resmi yang dikeluarkan pemerintah Indonesia (KTP / NIK) untuk mengidentifikasi detail individu terkait.]",
      names: ["SmartWills Basic", "SmartWills Advanced"],
      prices: ["IDR 388", "IDR 788"],
      summaries: ["Paket Surat Wasiat praktis dengan pembagian lump-sum untuk perencanaan warisan yang sederhana dan jelas.", "Paket Surat Wasiat lebih rinci dengan pembagian aset secara terperinci untuk kontrol dan fleksibilitas yang lebih besar."],
      best: ["Paket Surat Wasiat praktis dengan pembagian lump-sum untuk perencanaan warisan yang sederhana dan jelas.", "Individu yang ingin mencantumkan aset tertentu dan memiliki kontrol lebih rinci dalam perencanaan warisan mereka."],
      buttonLabels: ["Mulai Paket Anda Sekarang", "Mulai Paket Anda Sekarang"],
      buttonLinks: ["https://app.mysmartwills.com/?item_id=2", "https://app.mysmartwills.com/?item_id=4"],
      features: [[], []],
      plus: false,
      package: false
    },
    "non-malaysian": {
      title: "SmartWills Plus",
      intro: "Dirancang untuk kasus yang melibatkan Non-WNI, menawarkan opsi perencanaan Surat Wasiat yang lebih sesuai apabila pewasiat atau pihak terkait mencakup bukan Warga Negara Indonesia.",
      note: "Apabila salah satu dari Pewasiat, Pelaksana Wasiat, Wali, Saksi, atau Penerima Waris bukan Warga Negara Indonesia,\n[Diperlukan Nomor Paspor Internasional dan Nomor Identitas negara terkait untuk mengidentifikasi detail individu tersebut.]",
      names: ["SmartWills Basic+", "SmartWills Advanced+"],
      prices: ["IDR 489", "IDR 889"],
      summaries: ["Paket Surat Wasiat praktis untuk Non-WNI dengan pembagian aset lump-sum yang sederhana.", "Paket Surat Wasiat komprehensif untuk Non-WNI dengan pembagian aset secara rinci dan terperinci."],
      best: ["Individu atau keluarga Non-WNI yang membutuhkan Surat Wasiat sederhana dengan pembagian lump-sum dan pengaturan ahli waris yang jelas.", "Individu atau keluarga Non-WNI yang membutuhkan perencanaan warisan lebih rinci, dengan pembagian terperinci dan fleksibilitas lebih besar untuk pengaturan yang kompleks."],
      buttonLabels: ["Mulai Paket Anda Sekarang", "Mulai Paket Anda Sekarang"],
      buttonLinks: ["https://app.mysmartwills.com/?item_id=9", "https://app.mysmartwills.com/?item_id=11"],
      features: [[], []],
      plus: true,
      package: false
    },
    packages: {
      title: "Paket SmartWills",
      intro: "Pilih paket bundel pembuatan Surat Wasiat yang dirancang untuk pasangan, fleksibilitas jangka panjang, atau kebutuhan perencanaan warisan yang lebih menyeluruh.",
      note: "Pilih paket yang sesuai dengan kebutuhan Anda, atau hubungi tim SmartWills untuk panduan yang dipersonalisasi.",
      names: ["Wasiat Pasangan", "Wasiat Tanpa Batas Seumur Hidup", "SmartWills Pro"],
      prices: ["IDR 880", "IDR 2,500", "IDR 1,380"],
      summaries: isChinesePage
        ? ["遗产规划为两个个体提供完整的遗嘱解决方案,使家庭规划更加清晰,更有组织。", "通过遗嘱与遗嘱信托，为家庭与资产提供更全面的保障", "遗产规划解决方案,结合遗嘱和遗嘱信托,为更全面的家庭和资产保护。"]
        : ["Solusi Surat Wasiat lengkap untuk dua orang, menjadikan perencanaan warisan keluarga lebih jelas dan terorganisir.", "Perencanaan Surat Wasiat fleksibel untuk pembaruan seumur hidup, memberikan keleluasaan lebih besar dalam melindungi dan menata aset Anda.", "Solusi perencanaan warisan menyeluruh yang menggabungkan Surat Wasiat dan perwalian wasiat (testamentary trust) untuk perlindungan keluarga dan aset yang lebih komprehensif."],
      best: ["Pasangan suami-istri yang ingin menyiapkan dua Surat Wasiat bersama dan memilih paket Basic atau Advanced.", "Individu yang menginginkan kebebasan memperbarui Surat Wasiat kapan pun situasi hidup berubah.", "Individu yang mencari Surat Wasiat komprehensif dengan Testamentary Trust serta pendampingan SmartPlanner."],
      buttonLabels: ["Beli Sekarang", "Beli Sekarang", "Beli Sekarang"],
      buttonLinks: ["https://app.mysmartwills.com/event/?id=SMARTWILLSCOUPLE", "https://app.mysmartwills.com/event/?id=SWMYUNLIMITED", "https://app.mysmartwills.com/event/?id=SWMYPROPACKAGE"],
      features: [
        ["Untuk pasangan suami-istri", "2 × paket Surat Wasiat", "Pilih Paket Wasiat Basic atau Advanced", "Termasuk pencetakan", "Pembayaran satu kali"],
        ["Pembaruan Surat Wasiat tanpa batas seumur hidup", "Perbarui Surat Wasiat Anda seiring perubahan kondisi", "Belum termasuk pencetakan", "Solusi jangka panjang premium"],
        ["1 × Surat Wasiat Komprehensif dengan Testamentary Trust", "Termasuk pencetakan", "Dilayani oleh SmartPlanner bersertifikat"]
      ],
      plus: false,
      package: true
    }
  };

  function selectView(view, updateHash = false) {
    viewButtons.forEach((button) => {
      const selected = button.dataset.view === view;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
    });
    viewPanels.forEach((panel) => {
      panel.hidden = panel.dataset.viewPanel !== view;
    });
    if (viewSwitch) viewSwitch.dataset.active = view;
    if (viewToggle) viewToggle.setAttribute("aria-pressed", String(view === "services"));
    if (updateHash) history.replaceState(null, "", view === "services" ? "#smartgp" : "#plans");
  }

  function selectService(service, updateHash = true) {
    selectView("services");
    serviceButtons.forEach((button) => {
      const selected = button.dataset.service === service;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    servicePanels.forEach((panel) => {
      panel.hidden = panel.dataset.servicePanel !== service;
    });
    if (updateHash) history.replaceState(null, "", `#${service}`);
  }

  function selectNationality(nationality, updateHash = false) {
    const data = planData[nationality];
    if (!data) return;
    nationalityButtons.forEach((button) => {
      const selected = button.dataset.nationality === nationality;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
    });

    const title = document.querySelector("[data-plan-title]");
    const intro = document.querySelector("[data-plan-intro]");
    const note = document.querySelector("[data-plan-note]");
    if (title) title.textContent = data.title;
    if (intro) intro.textContent = data.intro;
    if (note) note.textContent = data.note;

    document.querySelectorAll("[data-plan-card]").forEach((card, index) => {
      const cardIsAvailable = index < data.names.length;
      card.hidden = !cardIsAvailable;
      if (!cardIsAvailable) {
        card.classList.remove("is-plus", "is-package");
        card.querySelector(".ps-package-features")?.replaceChildren();
        return;
      }
      card.classList.toggle("is-plus", data.plus);
      card.classList.toggle("is-package", data.package);
      const heading = card.querySelector("h3");
      const price = card.querySelector(".ps-price");
      const summary = card.querySelector(".ps-price-card__summary");
      const best = card.querySelector(".ps-best p");
      const button = card.querySelector(".ps-primary-button");
      const featureGrid = card.querySelector(".ps-feature-grid");
      const packageFeatures = card.querySelector(".ps-package-features");
      if (heading) heading.textContent = data.names[index];
      if (price) price.textContent = data.prices[index];
      if (summary) summary.textContent = data.summaries[index];
      if (best) best.textContent = data.best[index];
      if (featureGrid) featureGrid.hidden = data.package;
      if (packageFeatures) {
        packageFeatures.replaceChildren();
        (data.features[index] || []).forEach((feature) => {
          const item = document.createElement("li");
          item.textContent = feature;
          packageFeatures.append(item);
        });
        packageFeatures.hidden = !data.package;
      }
      if (button) {
        button.textContent = data.buttonLabels[index];
        button.href = data.buttonLinks[index];
        if (data.package) {
          button.target = "_blank";
          button.rel = "noopener noreferrer";
        } else {
          button.removeAttribute("target");
          button.removeAttribute("rel");
        }
      }
    });
    document.querySelector(".ps-pricing-shell")?.classList.toggle("is-packages", data.package);
    if (updateHash) history.replaceState(null, "", `#${nationality}`);
  }

  viewButtons.forEach((button) => button.addEventListener("click", () => selectView(button.dataset.view, true)));
  viewToggle?.addEventListener("click", () => {
    selectView(viewSwitch?.dataset.active === "services" ? "plans" : "services", true);
  });
  serviceButtons.forEach((button) => button.addEventListener("click", () => selectService(button.dataset.service)));
  nationalityButtons.forEach((button) => button.addEventListener("click", () => selectNationality(button.dataset.nationality, true)));

  document.querySelectorAll("[data-service-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      selectService(link.dataset.serviceLink);
      document.querySelector(".ps-explorer")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-plan-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      selectView("plans");
      selectNationality(link.dataset.planLink, true);
      document.querySelector(".ps-explorer")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll(".site-header__nav-dropdown").forEach((dropdown) => {
    let closeTimer;
    const openMenu = () => { window.clearTimeout(closeTimer); dropdown.open = true; };
    const closeMenu = () => {
      window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(() => {
        if (!dropdown.matches(":hover") && !dropdown.matches(":focus-within")) dropdown.open = false;
      }, 120);
    };
    dropdown.addEventListener("mouseenter", openMenu);
    dropdown.addEventListener("mouseleave", closeMenu);
    dropdown.addEventListener("focusin", openMenu);
    dropdown.addEventListener("focusout", closeMenu);
  });

  document.querySelectorAll(".site-header__mobile-menu > summary").forEach((summary) => {
    summary.addEventListener("click", (event) => {
      const details = summary.parentElement;
      if (details instanceof HTMLDetailsElement) {
        event.preventDefault();
        details.open = !details.open;
      }
    });
  });

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealSections = Array.from(document.querySelectorAll("main > section, .site-footer"));
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealSections.forEach((section) => section.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries, sectionObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          sectionObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealSections.forEach((section) => observer.observe(section));
  }

  function applyLocationTarget() {
    const target = location.hash.replace("#", "");
    if (servicePanels.some((panel) => panel.dataset.servicePanel === target)) {
      selectService(target, false);
      return;
    }

    selectView("plans");
    selectNationality(planData[target] ? target : "malaysian");
  }

  applyLocationTarget();
  window.requestAnimationFrame(applyLocationTarget);
  window.addEventListener("hashchange", applyLocationTarget);
})();
