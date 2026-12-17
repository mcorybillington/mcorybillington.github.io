// Adds a copy button to each code block on the page.
document.querySelectorAll("div.highlighter-rouge").forEach(function (block) {
  var code = block.querySelector("pre code") || block.querySelector("pre");
  if (!code || !navigator.clipboard) return;

  var button = document.createElement("button");
  button.type = "button";
  button.className = "copy-code";
  button.textContent = "Copy";
  button.setAttribute("aria-live", "polite");

  button.addEventListener("click", function () {
    // Drop the trailing newline so pasting into a shell doesn't run the command
    navigator.clipboard.writeText(code.textContent.replace(/\n+$/, "")).then(
      function () { button.textContent = "Copied!"; },
      function () { button.textContent = "Failed"; }
    ).then(function () {
      setTimeout(function () { button.textContent = "Copy"; }, 1500);
    });
  });

  block.classList.add("has-copy");
  block.appendChild(button);
});
