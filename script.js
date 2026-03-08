(function enableTabCycle() {
  const display = document.getElementById("image");
  const thumbEls = Array.from(document.querySelectorAll(".thumbnail"));
  const originalState = {
    html: display.innerHTML,
    bg: display.style.backgroundImage,
    color: display.style.color,
    fontSize: display.style.fontSize
  };

  let cycleIndex = 0;

  function showOriginal() {
    display.style.backgroundImage = originalState.bg || "";
    display.style.color = originalState.color || "";
    display.style.fontSize = originalState.fontSize || "";
    display.innerHTML = originalState.html;
  }

  function showImageFromThumbnail(th) {
    const img = document.createElement("img");
    img.src = th.src;
    img.alt = th.alt;
    img.style.width = "600px";
    img.style.height = "600px";
    img.style.display = "block";
    img.style.margin = "0 auto";

    display.innerHTML = "";
    display.appendChild(img);
    display.setAttribute("aria-label", th.alt);
  }

  function showState(idx) {
    if (idx === 0) {
      showOriginal();
    } else {
      const th = thumbEls[idx - 1];
      if (th) showImageFromThumbnail(th);
      else showOriginal();
    }
  }
  window.addEventListener("keydown", (e) => {
    const isTab = e.key === "Tab";
    if (!isTab) return;
    e.preventDefault();
    cycleIndex = (cycleIndex + 1) % (thumbEls.length + 1);
    showState(cycleIndex);
  });

  window.addEventListener("load", () => {
    if (document.body.hasAttribute("tabindex")) {
      document.body.focus();
    }
  });
})();
