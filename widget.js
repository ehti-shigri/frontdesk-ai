/*
  FrontDesk AI — website widget
  -----------------------------
  Client ki website mein sirf ye ek line lagani hai:

  <script src="https://your-domain.com/widget.js" data-client="brightsmile-dental"></script>

  Ye file neeche right corner mein chat bubble banati hai.
  Bubble khulne par FrontDesk AI ka chat page chhoti window mein khulta hai.
*/

(function () {
  var script = document.currentScript;
  var clientId = script.getAttribute("data-client") || "brightsmile-dental";
  var baseUrl = script.src.replace(/widget\.js.*$/, "");
  var chatUrl = baseUrl + "index.html#chat/" + clientId;

  // Chat bubble button
  var button = document.createElement("button");
  button.textContent = "Chat";
  button.setAttribute("aria-label", "Open chat");
  button.style.cssText =
    "position:fixed;right:20px;bottom:20px;z-index:99999;" +
    "border:0;border-radius:999px;padding:14px 22px;cursor:pointer;" +
    "background:linear-gradient(180deg,#1a7f57,#0f5c3e);color:#fff;" +
    "font:700 15px -apple-system,Segoe UI,Roboto,sans-serif;" +
    "box-shadow:0 14px 34px rgba(15,92,62,.35)";

  // Chat window
  var frame = document.createElement("iframe");
  frame.src = chatUrl;
  frame.title = "FrontDesk AI chat";
  frame.style.cssText =
    "position:fixed;right:20px;bottom:84px;z-index:99999;" +
    "width:min(420px,calc(100vw - 32px));height:min(640px,calc(100vh - 110px));" +
    "border:1px solid rgba(255,255,255,.7);border-radius:24px;display:none;" +
    "box-shadow:0 26px 60px rgba(15,35,55,.32);background:#eef4fb";

  button.addEventListener("click", function () {
    var open = frame.style.display !== "none";
    frame.style.display = open ? "none" : "block";
    button.textContent = open ? "Chat" : "Close";
  });

  document.body.appendChild(frame);
  document.body.appendChild(button);
})();
