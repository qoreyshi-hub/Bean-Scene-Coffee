const navIocn = document.querySelector(".navIocn");
const nav = document.querySelector(".nav");
const xMark = document.querySelector(".x-mark");

navIocn.addEventListener("click", () => {
  nav.classList.remove("-left-50");
  navIocn.classList.add("hidden");
  nav.classList.add("left-0");
  xMark.classList.remove("hidden");
  xMark.classList.add("block");
});
xMark.addEventListener("click", () => {
  navIocn.classList.remove("hidden");
  navIocn.classList.add("block");
  xMark.classList.remove("block");
  xMark.classList.add("hidden");
  nav.classList.remove("left-0");
  nav.classList.add("-left-50");
});

///////////////////////
