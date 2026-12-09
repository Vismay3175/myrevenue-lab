(function() {
  var WEB3FORMS_KEY = "c8cf2541-41f7-46fd-890e-21359d497a58";

  document.querySelectorAll('form[action="https://api.web3forms.com/submit"]').forEach(function(form) {
    var existing = form.querySelector('input[name="access_key"]');
    if (existing) {
      existing.value = WEB3FORMS_KEY;
    } else {
      var input = document.createElement("input");
      input.type = "hidden";
      input.name = "access_key";
      input.value = WEB3FORMS_KEY;
      form.prepend(input);
    }
  });
})();
