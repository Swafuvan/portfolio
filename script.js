(function () {
  var clock = document.getElementById("clock");

  function tick() {
    try {
      var t = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());

      clock.textContent = t + " IST";
    } catch (e) {}
  }

  tick();
  setInterval(tick, 30000);

  var btn = document.getElementById("copy");
  var note = document.getElementById("copied");
  var email = document.getElementById("email");

  btn.addEventListener("click", function () {
    function selectText() {
      var range = document.createRange();
      range.selectNodeContents(email);

      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);

      note.textContent = "Selected";
    }

    try {
      navigator.clipboard.writeText(email.textContent).then(
        function () {
          note.textContent = "Copied";
        },
        selectText
      );
    } catch (e) {
      selectText();
    }
  });
})();