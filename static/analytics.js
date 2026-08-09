(function () {
  "use strict";

  var STORAGE_KEY = "llm_gateway_vid";
  var API_BASE = window.LLM_GATEWAY_ANALYTICS_URL || "/api";

  function uuid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0;
      var v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  function getVisitorId() {
    try {
      var existing = localStorage.getItem(STORAGE_KEY);
      if (existing) return existing;
      var id = uuid();
      localStorage.setItem(STORAGE_KEY, id);
      return id;
    } catch (_) {
      return uuid();
    }
  }

  function getUtmParams() {
    var params = new URLSearchParams(window.location.search);
    return {
      utm_source: params.get("utm_source") || null,
      utm_medium: params.get("utm_medium") || null,
      utm_campaign: params.get("utm_campaign") || null,
      utm_content: params.get("utm_content") || null,
      utm_term: params.get("utm_term") || null,
    };
  }

  function send(payload) {
    var body = JSON.stringify(payload);
    if (navigator.sendBeacon) {
      var blob = new Blob([body], { type: "application/json" });
      if (navigator.sendBeacon(API_BASE + "/events", blob)) return;
    }
    fetch(API_BASE + "/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: body,
      keepalive: true,
    }).catch(function () {});
  }

  var visitorId = getVisitorId();
  var utm = getUtmParams();

  window.llmGatewayAnalytics = {
    visitorId: visitorId,
    track: function (eventType, metadata) {
      send({
        visitor_id: visitorId,
        event_type: eventType,
        page: window.location.pathname,
        referrer: document.referrer || null,
        metadata: metadata || {},
        ...utm,
      });
    },
  };

  window.llmGatewayAnalytics.track("page_view");

  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-track]");
    if (!el) return;
    window.llmGatewayAnalytics.track(el.dataset.track, {
      href: el.getAttribute("href") || null,
      label: el.textContent.trim(),
    });
  });
})();
