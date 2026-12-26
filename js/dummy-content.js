(function () {
  "use strict";

  var placeholder = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">' +
    '<rect width="1200" height="800" fill="#d9d9d9"/>' +
    '<rect x="34" y="34" width="1132" height="732" rx="28" fill="#eeeeee" stroke="#b7b7b7" stroke-width="8"/>' +
    '<circle cx="600" cy="330" r="105" fill="#c7c7c7"/>' +
    '<path d="M475 330l82 82 168-168" fill="none" stroke="#8d8d8d" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<text x="600" y="560" text-anchor="middle" fill="#626262" font-family="Arial,sans-serif" font-size="58" font-weight="700">DUMMY IMAGE</text>' +
    '<text x="600" y="625" text-anchor="middle" fill="#858585" font-family="Arial,sans-serif" font-size="28">Placeholder visual</text>' +
    '</svg>'
  );

  function setText(element, text) {
    element.textContent = text;
  }

  function replaceText(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (node.parentElement.closest("script, style, noscript")) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    var nodes = [];
    var node;
    while ((node = walker.nextNode())) nodes.push(node);

    nodes.forEach(function (textNode) {
      var parent = textNode.parentElement;
      var tag = parent.tagName.toLowerCase();
      var value = "Sample text";

      if (tag === "h1") value = "Dummy Page Title";
      else if (tag === "h2") value = "Sample Section Heading";
      else if (tag === "h3") value = "Sample Item";
      else if (tag === "p") value = "This is sample placeholder text. Replace it with your final website copy.";
      else if (tag === "a") value = "Sample Link";
      else if (tag === "button") value = "Sample Button";
      else if (tag === "li") value = "Sample list item";
      else if (tag === "small") value = "Sample label";
      else if (tag === "address") value = "Sample address";
      else if (tag === "b" || tag === "strong") value = "Sample";
      else if (tag === "em") value = "Sample";
      else if (tag === "span") value = "Sample";
      else if (tag === "figcaption") value = "Sample image caption";
      else if (tag === "label") value = "Sample label";
      else if (tag === "option") value = "Sample option";

      textNode.nodeValue = value;
    });
  }

  function replaceImages(root) {
    (root || document).querySelectorAll("img").forEach(function (image) {
      image.src = placeholder;
      image.srcset = "";
      image.alt = "Dummy image";
      image.removeAttribute("onerror");
      image.loading = "lazy";
    });

    (root || document).querySelectorAll("picture source").forEach(function (source) {
      source.remove();
    });
  }

  function removeLogos() {
    document.querySelectorAll(".logo").forEach(function (logo) {
      logo.remove();
    });
    document.querySelectorAll(".brand img").forEach(function (logo) {
      logo.remove();
    });
  }

  function updateForms() {
    document.querySelectorAll("input[placeholder]").forEach(function (input) {
      input.placeholder = "Enter sample text";
    });
    document.querySelectorAll("textarea[placeholder]").forEach(function (textarea) {
      textarea.placeholder = "Enter sample text";
    });
  }

  function updateAttributes() {
    document.querySelectorAll("[aria-label]").forEach(function (element) {
      element.setAttribute("aria-label", "Sample label");
    });
    document.querySelectorAll("a[href]").forEach(function (link) {
      var href = link.getAttribute("href");
      if (/^(https?:|mailto:)/i.test(href)) link.setAttribute("href", "#");
    });
  }

  function keepStagesDummy() {
    document.querySelectorAll(".stage").forEach(function (stage) {
      var observer = new MutationObserver(function (mutations) {
        mutations.forEach(function (mutation) {
          mutation.addedNodes.forEach(function (node) {
            if (node.nodeType !== Node.ELEMENT_NODE) return;
            replaceText(node);
            replaceImages(node);
          });
        });
      });

      observer.observe(stage, { childList: true, subtree: true });
    });
  }

  document.title = "Dummy Website | Sample Content";
  document.querySelectorAll('meta[name="description"]').forEach(function (meta) {
    meta.content = "A sample website using placeholder text and images.";
  });

  removeLogos();
  replaceImages();
  replaceText(document.body);
  updateForms();
  updateAttributes();
  keepStagesDummy();

  document.querySelectorAll("footer .base").forEach(function (base) {
    setText(base, "© 2026 Dummy Website. All rights reserved.");
  });
})();
