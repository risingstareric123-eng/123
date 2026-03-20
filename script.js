(function () {
  var data = window.h5Content || {};

  function query(selector) {
    return document.querySelector(selector);
  }

  function createElement(tagName, className, text) {
    var element = document.createElement(tagName);
    if (className) {
      element.className = className;
    }
    if (typeof text === "string") {
      element.textContent = text;
    }
    return element;
  }

  function setText(selector, value) {
    var element = query(selector);
    if (element) {
      element.textContent = value || "";
    }
  }

  function renderAsset(container, options) {
    if (!container) {
      return;
    }

    container.textContent = "";

    if (options && options.src) {
      var image = document.createElement("img");
      image.src = options.src;
      image.alt = options.alt || "";
      image.loading = "lazy";
      container.appendChild(image);
      return;
    }

    var placeholder = createElement("div", "asset-placeholder");
    placeholder.appendChild(createElement("strong", "", options.title));
    placeholder.appendChild(createElement("span", "", options.note));
    container.appendChild(placeholder);
  }

  function renderKeywords(items) {
    var container = query("#keywords-grid");
    if (!container) {
      return;
    }

    items.forEach(function (item) {
      var card = createElement("article", "keyword-card surface reveal");
      card.appendChild(createElement("p", "keyword-word", item.word));
      card.appendChild(createElement("p", "keyword-brief", item.brief));
      container.appendChild(card);
    });
  }

  function renderTimeline(items) {
    var container = query("#timeline-list");
    if (!container) {
      return;
    }

    items.forEach(function (item) {
      var card = createElement("article", "timeline-item reveal");
      var copy = createElement("div", "timeline-copy");
      copy.appendChild(createElement("p", "timeline-period", item.period));
      copy.appendChild(createElement("h3", "timeline-title", item.title));
      copy.appendChild(createElement("p", "timeline-summary", item.summary));

      var asset = createElement("div", "timeline-asset asset-frame");
      renderAsset(asset, {
        src: item.image,
        alt: item.title,
        title: "阶段配图",
        note: item.imageLabel || "建议替换为里程碑事件相关配图"
      });

      card.appendChild(copy);
      card.appendChild(asset);
      container.appendChild(card);
    });
  }

  function renderLetter(letter) {
    setText("#letter-title", letter.title);
    setText("#letter-salutation", letter.salutation);
    setText("#letter-closing", letter.closing);
    setText("#letter-signature", letter.signature);

    var body = query("#letter-body");
    if (!body) {
      return;
    }

    letter.paragraphs.forEach(function (paragraph) {
      body.appendChild(createElement("p", "", paragraph));
    });
  }

  function renderSignatures(items) {
    var container = query("#signature-grid");
    if (!container) {
      return;
    }

    items.forEach(function (item) {
      var card = createElement("article", "signature-card surface reveal");
      card.appendChild(createElement("p", "signature-dept", item.department));
      card.appendChild(createElement("h3", "signature-name", item.name));
      card.appendChild(createElement("p", "signature-message", item.message));
      container.appendChild(card);
    });
  }

  function initReveal() {
    var elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach(function (element) {
        element.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.16
      }
    );

    elements.forEach(function (element) {
      observer.observe(element);
    });
  }

  function init() {
    var meta = data.meta || {};
    var cover = data.cover || {};
    var letter = data.letter || {};
    var closing = data.closing || {};

    document.title = meta.pageTitle || "送领导升迁祝福 H5";

    setText("#cover-kicker", cover.kicker);
    setText("#cover-title", cover.title);
    setText("#leader-name", cover.leaderName || meta.leaderName);
    setText("#promotion-title", cover.promotionTitle);
    setText("#cover-subtitle", cover.subtitle);
    setText("#team-signature", cover.teamSignature || meta.teamName);
    setText("#publish-date", meta.date);
    setText("#cover-asset-note", cover.coverAssetNote);

    renderAsset(query("#cover-asset"), {
      src: cover.coverImage,
      alt: cover.leaderName || "封面图",
      title: "封面视觉",
      note: "建议使用横向质感大图，保持商务纪念氛围。"
    });

    renderKeywords(data.keywords || []);
    renderTimeline(data.timeline || []);
    renderLetter(letter);
    renderSignatures(data.signatures || []);

    setText("#closing-headline", closing.headline);
    setText("#closing-message", closing.message);
    setText("#closing-footer", closing.footer);
    setText("#qr-caption", closing.qrCaption);

    renderAsset(query("#qr-asset"), {
      src: closing.qrImage,
      alt: "二维码",
      title: "扫码进入纪念页",
      note: "发布后替换为真实二维码图片即可用于手机传播。"
    });

    initReveal();
  }

  init();
})();
