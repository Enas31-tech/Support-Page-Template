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

  function safeHttpsUrl(value) {
    try {
      const url = new URL(text(value));
      return url.protocol === "https:" ? url.href : "";
    } catch {
      return "";
    }
  }

  function addText(parent, tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = value;
    parent.appendChild(node);
    return node;
  }

  function renderMethod(method) {
    if (!method || method.enabled !== true) return null;

    const name = text(method.name);
    const recipient = text(method.recipient);
    const type = text(method.type);
    if (!name || !recipient || !["link", "qr"].includes(type)) return null;

    const imagePath = safeLocalImagePath(method.image);
    const url = type === "link" ? safeHttpsUrl(method.url) : "";
    if (type === "link" && !url) return null;
    if (type === "qr" && !imagePath) return null;

    const card = document.createElement("article");
    card.className = "method-card";
    addText(card, "h3", "", name);

    const description = text(method.description);
    if (description) addText(card, "p", "method-description", description);

    if (imagePath) {
      const imageLink = document.createElement("a");
      imageLink.className = "qr-link";
      imageLink.href = imagePath;
      imageLink.target = "_blank";
      imageLink.rel = "noopener noreferrer";
      imageLink.setAttribute("aria-label", "開啟 " + name + " 的 QR 圖片原檔");

      const image = document.createElement("img");
      image.className = "qr-image";
      image.src = imagePath;
      image.alt = name + " 收款 QR Code";
      image.loading = "lazy";
      imageLink.appendChild(image);
      card.appendChild(imageLink);
      image.addEventListener("error", () => imageLink.remove(), { once: true });
    }

    addText(card, "p", "recipient", "收款人：" + recipient);

    if (url) {
      const link = document.createElement("a");
      link.className = "action-link";
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "前往支付頁面";
      card.appendChild(link);
    }
    return card;
  }

  const projectName = text(config.projectName, "本專案");
  document.title = "支持「" + projectName + "」";
  document.getElementById("page-title").textContent = "支持「" + projectName + "」";
  document.getElementById("intro").textContent =
    text(config.intro, "如果這個專案對你有幫助，歡迎自由支持後續開發與維護。");
  document.getElementById("footer-project").textContent =
    text(config.footerText, "感謝你的支持。");

  const homeUrl = safeLocalImagePath(text(config.homeUrl, "../")) || "../";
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

  if (count === 0) {
    root.replaceChildren();
    addText(root, "p", "empty-state",
      "支持方式正在整理中。專案功能仍可免費使用。");
  }
})();
