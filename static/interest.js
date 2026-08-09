(function () {
  "use strict";

  var API_BASE = window.LLM_GATEWAY_ANALYTICS_URL || "/api";
  var pendingFeature = null;
  var counts = { adaptive_limits: 0, cost_optimizer: 0, ai_routing: 0 };

  var modal = document.getElementById("interest-modal");
  var emailInput = document.getElementById("interest-email");
  var featureLabel = document.getElementById("interest-feature-label");

  function updateCount(feature, count) {
    counts[feature] = count;
    document.querySelectorAll('[data-feature="' + feature + '"] .cnt').forEach(function (el) {
      el.textContent = count;
    });
  }

  function loadCounts() {
    fetch(API_BASE + "/interest/counts")
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        Object.keys(data).forEach(function (key) {
          updateCount(key, data[key]);
        });
      })
      .catch(function () {});
  }

  function markVoted(feature) {
    document.querySelectorAll('[data-feature="' + feature + '"]').forEach(function (btn) {
      btn.classList.add("voted");
      btn.querySelector(".vote-label").textContent = "◆ Interested";
    });
    try {
      localStorage.setItem("llm_gateway_voted_" + feature, "1");
    } catch (_) {}
  }

  function restoreVotes() {
    ["adaptive_limits", "cost_optimizer", "ai_routing"].forEach(function (feature) {
      try {
        if (localStorage.getItem("llm_gateway_voted_" + feature)) {
          markVoted(feature);
        }
      } catch (_) {}
    });
  }

  function openModal(feature, label) {
    pendingFeature = feature;
    featureLabel.textContent = label;
    emailInput.value = "";
    modal.classList.add("open");
    emailInput.focus();
  }

  function closeModal() {
    modal.classList.remove("open");
    pendingFeature = null;
  }

  function submitInterest(email) {
    if (!pendingFeature) return;

    var payload = {
      visitor_id: window.llmGatewayAnalytics.visitorId,
      feature: pendingFeature,
      email: email || null,
    };

    fetch(API_BASE + "/interest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        markVoted(pendingFeature);
        if (data.count != null) updateCount(pendingFeature, data.count);
        window.llmGatewayAnalytics.track("early_access_interest", {
          feature: pendingFeature,
          has_email: !!email,
        });
        closeModal();
      })
      .catch(function () {
        markVoted(pendingFeature);
        closeModal();
      });
  }

  window.voteInterest = function (btn) {
    if (btn.classList.contains("voted")) return;
    var feature = btn.dataset.feature;
    var label = btn.dataset.label;
    openModal(feature, label);
  };

  document.getElementById("interest-submit").addEventListener("click", function () {
    var email = emailInput.value.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailInput.style.borderColor = "var(--coral)";
      return;
    }
    emailInput.style.borderColor = "";
    submitInterest(email || null);
  });

  document.getElementById("interest-skip").addEventListener("click", function () {
    submitInterest(null);
  });

  document.getElementById("interest-close").addEventListener("click", closeModal);

  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });

  loadCounts();
  restoreVotes();
})();
