(function() {
  var GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxU4OwGVFe8l1Q8pvV2aCrbXOdxvKsg_xezPS-BB_jtxAvX0jyJYVbCEypyDBdzrVUoAg/exec";

  document.querySelectorAll('form[action="https://api.web3forms.com/submit"]').forEach(function(form) {
    form.action = GOOGLE_SCRIPT_URL;

    var wrapper = document.createElement("div");
    wrapper.style.display = "none";

    var redirect = document.createElement("input");
    redirect.type = "hidden";
    redirect.name = "redirect";
    var url = window.location.href.split("?")[0];
    redirect.value = url + "?submitted=true";
    wrapper.appendChild(redirect);

    var pageName = document.title.split("|")[0].trim() || "Website";
    var pageSource = document.createElement("input");
    pageSource.type = "hidden";
    pageSource.name = "page_source";
    pageSource.value = pageName;
    wrapper.appendChild(pageSource);

    form.prepend(wrapper);
  });

  if (window.location.search.indexOf("submitted=true") !== -1) {
    var toast = document.createElement("div");
    toast.style.cssText = "position:fixed;top:24px;right:24px;z-index:999999;background:#065f46;color:#fff;padding:16px 28px;border-radius:12px;font-size:15px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,0.2);display:flex;align-items:center;gap:10px;animation:slideIn .4s ease";
    toast.innerHTML = '<span style="font-size:20px">&#10003;</span> Your inquiry has been submitted successfully!';
    document.body.appendChild(toast);
    setTimeout(function() { toast.style.opacity = "0"; toast.style.transition = "opacity .5s"; }, 4000);
    setTimeout(function() { toast.remove(); }, 4500);
    history.replaceState(null, "", window.location.pathname);
  }
})();
