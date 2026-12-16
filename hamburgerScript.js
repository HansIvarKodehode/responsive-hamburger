const dropBtn = document.getElementById("dropDownButton");
const dropBar = document.getElementById("dropDownMenu");

dropBtn.addEventListener("click", () => toggleDrop());

function toggleDrop() {
  //   let disp = dropBar.style.display;
  //   if (disp == "none") {
  //     disp = "block";
  //   } else {
  //     disp = "none";
  //   }

  //   dropBar.style.display = disp;
  dropBar.classList.toggle("hidden");
}

// don't rightly know why, but this makes it work better...
// dropBar.style.display = "none";
