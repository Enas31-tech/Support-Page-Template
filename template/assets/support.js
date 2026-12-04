(() => {
  "use strict";

  const config = window.SUPPORT_CONFIG || {};
  const sharedPayments = window.SUPPORT_PAYMENTS;
  const root = document.getElementById("methods");
  const text = (value, fallback = "") =>
    typeof value === "string" ? value.trim() : fallback;

  function safeLocalImagePath(value) {
    const path = text(value);
    if (!path || path.startsWith("/") || path.startsWith("//") ||
        /^[a-z][a-z0-9+.-]*:/i.test(path) || path.includes("..")) return "";
    return path;
  }

  function safeHomeUrl(value) {
    const url = text(value, "../");
    if (!url || url.startsWith("//") || /[\u0000-\u001f\u007f]/.test(url)) return "../";
    if (/^https?:\/\//i.test(url) || /^(?:\.{1,2}\/|\/|#)/.test(url)) return url;
    return "../";
  }

  function addText(parent, tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = value;
    parent.appendChild(node);
    return node;
  }

  function showEmptyState() {
    root.replaceChildren();
    addText(root, "p", "empty-state", "目前沒有可顯示的支持方式。");
  }

  function renderMethod(method) {
    if (!method || method.enabled !== true) return null;
    const name = text(method.name);
    const imagePath = safeLocalImagePath(method.image);
    if (!name || !imagePath) return null;

    const card = document.createElement("article");
    card.className = "method-card";
    addText(card, "h3", "", name);

    const description = text(method.description);
    if (description) addText(card, "p", "method-description", description);

    const imageLink = document.createElement("a");
    imageLink.className = "qr-link";
    imageLink.href = imagePath;
    imageLink.target = "_blank";
    imageLink.rel = "noopener noreferrer";
    imageLink.setAttribute("aria-label", "開啟 " + name + " 的 QR 圖片原檔");

    const image = document.createElement("img");
    image.className = "qr-image";
    image.src = imagePath;
    image.alt = name + " QR Code，掃描後前往相應付款帳戶";
    image.loading = "lazy";
    imageLink.appendChild(image);
    card.appendChild(imageLink);
    image.addEventListener("error", () => {
      card.remove();
      if (!root.querySelector(".method-card")) showEmptyState();
    }, { once: true });
    return card;
  }

  const projectName = text(config.projectName, "本專案");
  document.title = "支持「" + projectName + "」";
  document.getElementById("page-title").textContent = "支持「" + projectName + "」";
  document.getElementById("intro").textContent =
    text(config.intro, "如果這個專案對你有幫助，歡迎自由支持後續開發與維護。");
  document.getElementById("footer-project").textContent =
    text(config.footerText, "感謝你的支持。");

  const homeUrl = safeHomeUrl(config.homeUrl);
  document.getElementById("project-home").href = homeUrl;
  document.getElementById("footer-home").href = homeUrl;

  const methods = Array.isArray(sharedPayments) ? sharedPayments : [];
  let count = 0;
  methods.forEach((method) => {
    const card = renderMethod(method);
    if (card) {
      root.appendChild(card);
      count += 1;
    }
  });

  if (count === 0) showEmptyState();
  root.setAttribute("aria-busy", "false");
})();
