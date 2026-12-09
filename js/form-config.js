(function() {
  var WEB3FORMS_KEY = "c8cf2541-41f7-46fd-890e-21359d497a58";

  document.querySelectorAll('form[action="https://api.web3forms.com/submit"]').forEach(function(form) {
    var wrapper = document.createElement("div");
    wrapper.style.display = "none";

    var existing = form.querySelector('input[name="access_key"]');
    if (existing) {
      existing.value = WEB3FORMS_KEY;
    } else {
      var input = document.createElement("input");
      input.type = "hidden";
      input.name = "access_key";
      input.value = WEB3FORMS_KEY;
      wrapper.appendChild(input);
    }

    var redirect = document.createElement("input");
    redirect.type = "hidden";
    redirect.name = "redirect";
    var url = window.location.href.split("?")[0];
    redirect.value = url + "?submitted=true";
    wrapper.appendChild(redirect);

    var pageName = document.title.split("|")[0].trim() || "Website";
    var subject = document.createElement("input");
    subject.type = "hidden";
    subject.name = "subject";
    subject.value = "New Inquiry - RevenueLab (" + pageName + ")";
    wrapper.appendChild(subject);

    var fromName = document.createElement("input");
    fromName.type = "hidden";
    fromName.name = "from_name";
    fromName.value = "RevenueLab Website";
    wrapper.appendChild(fromName);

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
