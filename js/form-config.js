(function() {
  var GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxU4OwGVFe8l1Q8pvV2aCrbXOdxvKsg_xezPS-BB_jtxAvX0jyJYVbCEypyDBdzrVUoAg/exec";

  function showToast(message, isError) {
    var bg = isError ? "#991b1b" : "#065f46";
    var icon = isError ? "&#10007;" : "&#10003;";
    var toast = document.createElement("div");
    toast.style.cssText = "position:fixed;top:24px;right:24px;z-index:999999;background:" + bg + ";color:#fff;padding:16px 28px;border-radius:12px;font-size:15px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,0.2);display:flex;align-items:center;gap:10px";
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(function() { toast.style.opacity = "0"; toast.style.transition = "opacity .5s"; }, 4000);
    setTimeout(function() { toast.remove(); }, 4500);
  }

  document.querySelectorAll('form[action="https://api.web3forms.com/submit"]').forEach(function(form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();

      var formData = new FormData(form);
      var pageName = document.title.split("|")[0].trim() || "Website";
      formData.append("page_source", pageName);

      var submitBtn = form.querySelector('button[type="submit"]');
      var originalText = submitBtn ? submitBtn.innerHTML : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = "Submitting...";
      }

      fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: formData
      })
      .then(function() {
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
})();
