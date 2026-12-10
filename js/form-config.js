(function() {
  var GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxU4OwGVFe8l1Q8pvV2aCrbXOdxvKsg_xezPS-BB_jtxAvX0jyJYVbCEypyDBdzrVUoAg/exec";
  var RECAPTCHA_SITE_KEY = "6LdgBUQuAAAAACrqaCfIKUPzMg7vqqXJXWh-pvkM";
  var COOLDOWN_MS = 60000;

  var lastSubmitTime = 0;

  var script = document.createElement("script");
  script.src = "https://www.google.com/recaptcha/api.js?render=" + RECAPTCHA_SITE_KEY;
  document.head.appendChild(script);

  function showToast(message, isError) {
    var bg = isError ? "#991b1b" : "#065f46";
    var toast = document.createElement("div");
    toast.style.cssText = "position:fixed;top:24px;right:24px;z-index:999999;background:" + bg + ";color:#fff;padding:16px 28px;border-radius:12px;font-size:15px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,0.2);display:flex;align-items:center;gap:10px";
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(function() { toast.style.opacity = "0"; toast.style.transition = "opacity .5s"; }, 4000);
    setTimeout(function() { toast.remove(); }, 4500);
  }

  document.querySelectorAll('form[action="https://api.web3forms.com/submit"]').forEach(function(form) {
    var honeypot = document.createElement("div");
    honeypot.style.cssText = "position:absolute;left:-9999px;top:-9999px";
    honeypot.setAttribute("aria-hidden", "true");
    honeypot.innerHTML = '<input type="text" name="website" tabindex="-1" autocomplete="off">';
    form.appendChild(honeypot);

    var notice = document.createElement("p");
    notice.style.cssText = "font-size:11px;color:#94a3b8;margin-top:8px;text-align:center;line-height:1.4";
    notice.innerHTML = 'This site is protected by reCAPTCHA and the Google <a href="https://policies.google.com/privacy" target="_blank" style="color:#64748b;text-decoration:underline">Privacy Policy</a> and <a href="https://policies.google.com/terms" target="_blank" style="color:#64748b;text-decoration:underline">Terms of Service</a> apply.';
    form.appendChild(notice);

    form.addEventListener("submit", function(e) {
      e.preventDefault();

      var now = Date.now();
      if (now - lastSubmitTime < COOLDOWN_MS) {
        var secs = Math.ceil((COOLDOWN_MS - (now - lastSubmitTime)) / 1000);
        showToast("Please wait " + secs + " seconds before submitting again.", true);
        return;
      }

      var honeypotVal = form.querySelector('input[name="website"]');
      if (honeypotVal && honeypotVal.value) {
        showToast("Your inquiry has been submitted successfully!", false);
        form.reset();
        return;
      }

      var submitBtn = form.querySelector('button[type="submit"]');
      var originalText = submitBtn ? submitBtn.innerHTML : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = "Submitting...";
      }

      grecaptcha.ready(function() {
        grecaptcha.execute(RECAPTCHA_SITE_KEY, { action: "submit" }).then(function(token) {
          var formData = new FormData(form);
          var pageName = document.title.split("|")[0].trim() || "Website";
          formData.append("page_source", pageName);
          formData.append("g-recaptcha-response", token);

          fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            body: formData
          })
          .then(function() {
            lastSubmitTime = Date.now();
            showToast("Your inquiry has been submitted successfully!", false);
            form.reset();
          })
          .catch(function() {
            showToast("Something went wrong. Please try again.", true);
          })
          .finally(function() {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalText;
            }
          });
        });
      });
    });
  });
})();
