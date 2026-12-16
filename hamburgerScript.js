const dropBtn = document.getElementById("dropDownButton");
const dropBar = document.getElementById("dropDownMenu");
const body = document.body;
const overlay = document.getElementById("overlay");

dropBtn.addEventListener("click", () => toggleDrop());

function toggleDrop() {
  //   let disp = dropBar.style.display;
  //   if (disp == "none") {
  //     disp = "block";
  //   } else {
  //     disp = "none";
  //   }

  //   dropBar.style.display = disp;
  //   if (dropBar.classList.contains("hidden")) {
  //     dropBar.classList.remove("disappear");
  //     dropBar.classList.toggle("hidden");
  //     dropBar.classList.toggle("animate");
  //     body.style.overflow = "hidden";
  //     overlay.style.display = "block";
  //   } else {
  //     dropBar.classList.remove("animate");
  //     dropBar.classList.toggle("hidden");
  //     dropBar.classList.toggle("disappear");
  //     body.style.overflow = "auto";
  //     overlay.style.display = "none";
  //   }

  if (dropBtn.innerText == "☰") {
    dropBtn.innerText = "X";
    dropBtn.style.fontSize = "xx-large";
    dropBar.classList.remove("disappear");
    dropBar.classList.toggle("hidden");
    dropBar.classList.toggle("animate");
    body.style.position = "fixed";
    body.style.overflowY = "scroll";
    // overlay.style.display = "block";
    overlay.classList.add("showOverlay");
    dropBtn.ariaExpanded = "true";
  } else {
    dropBtn.innerText = "☰";
    dropBtn.style.fontSize = "x-large";
    dropBar.classList.remove("animate");
    dropBar.classList.toggle("hidden");
    dropBar.classList.toggle("disappear");
    body.style.position = "static";
    // overlay.style.display = "none";
    overlay.classList.remove("showOverlay");
    dropBtn.ariaExpanded = "false";
  }
  console.log(dropBtn.ariaExpanded);
}

// don't rightly know why, but this makes it work better...
// dropBar.style.display = "none";
