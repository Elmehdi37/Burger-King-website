// Function to display the join box.
let box = document.getElementsByClassName("box")[0];
let check = false;
let timer;
const startTimer = () => {
  timer = setTimeout(() => {
    check = false;
    box.style.display = "none";
  }, 5000);
};
function joinBox() {
  if (!check) {
    check = true;
    box.style.display = "flex";
    startTimer();
  } else {
    check = false;
    clearTimeout(timer);
    box.style.display = "none";
  }
}

box.addEventListener("mouseenter", () => {
  clearTimeout(timer);
});

box.addEventListener("mouseleave", () => {
  startTimer();
});

box.addEventListener("click", (e) => {
  e.stopPropagation();
});

// Function for showing and hiding links
let visible = false;
const linkBox = document.getElementsByClassName("links")[0]; 

function showHideLinks() {
  if (!visible) {
    linkBox.style.display = "flex";
    visible = !visible;
  } else {
    linkBox.style.display = "none";
    visible = !visible;
  }
}
