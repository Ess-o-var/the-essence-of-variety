const id = (id) => document.getElementById(id);
const idQuery = (id, selector) => document.getElementById(id).querySelector(selector);
const idQueryAll = (id, selector) => document.getElementById(id).querySelectorAll(selector);

const scrollAmount = 125;

const headings = idQueryAll("mainContent", ".heading-2");
const artworks = idQueryAll("mainContent", ".btn--art");
const viewerBtns = [id("nextImg"), id("prevImg")];
let navigationLinks;

let targArt;
let targGroup;
let targIndex;
let nextIndex;
let activeArt;

function loopIndex(value, min, max) {
  max = max - 1;
  if (value > max) value = min;
  if (value < min) value = max;
  return value;
}

function findIndex(parent, child) {
  for (i = 0; i < parent.children.length; i++) {
    if (parent.children[i] === child) return i;
  }
}

function findActiveArt(parent, active) {
  for (elm of parent) {
    if (elm.querySelector(".artwork").src === active.querySelector(".artwork").src) {
      return elm;
    }
  }
}

function setActive(elm, parent) {
  elm.classList.add("active");
  let activeLinks = parent.querySelectorAll(".active");

  if (activeLinks.length > 1) {
    for (active of activeLinks) {active.classList.remove("active");}
    elm.classList.add("active");
  }
}

function toggleDropdown(target) {
  target.nextElementSibling.classList.toggle("hidden");
}


// show image viewer, find and display clicked image
function showViewer(target) {
  for (art of artworks) {
    if (target === art) {
      if (!art.parentNode.classList.contains("project__imgs")) {
        if (art.parentNode.classList.contains("art-group") ||
        art.parentNode.classList.contains("caro__group")) {
          targArt = art;
          targGroup = art.parentNode;
          targIndex = findIndex(targGroup, targArt);
        }
        for (btn of viewerBtns) btn.classList.remove("hidden");
        id("viewerIndex").classList.remove("hidden");
        id("viewerIndex").innerHTML = targGroup.innerHTML;
        id("viewerIndex").children[targIndex].classList.add("active");
        targGroup = id("viewerIndex").children;
      } else for (btn of viewerBtns) btn.classList.add("hidden");
      id("viewerImg").src = art.querySelector(".artwork").src;
      break;
    }
  }
  id("root").classList.add("no-scroll");
  id("viewer").classList.remove("hidden");
}

function hideViewer() {
  id("root").classList.remove("no-scroll");
  id("viewerIndex").innerHTML = "";
  id("viewer").classList.add("hidden");
}


// clicking image viewer indices to change active image
id("viewer").addEventListener("click", (e) => {
  activeArt = idQuery("viewerIndex", ".active");

  if (e.target.classList.contains("btn--art")) {
    activeArt.classList.remove("active");
    e.target.classList.add("active");

    id("viewerImg").src = e.target.querySelector(".artwork").src;
  }
})


// full image viewer + image carousel navigation
function changeImage(elm, direction) {
  if (elm.classList.contains("btn--caro")) {
    activeArt = elm.parentNode.parentNode.querySelector(".caro__group > .active");
    targGroup = elm.parentNode.parentNode.querySelector(".caro__group");
  } else if (elm.classList.contains("btn--viewer")) {
    activeArt = idQuery("viewerIndex", ".active");
    targGroup = id("viewerIndex");
  }

  activeArt.classList.remove("active");

  if (direction) {
    if (activeArt.nextElementSibling) {
      activeArt = activeArt.nextElementSibling;
    } else {
      activeArt = targGroup.firstElementChild;
    }
  } else {
    if (activeArt.previousElementSibling) {
      activeArt = activeArt.previousElementSibling;
    } else {
      activeArt = targGroup.lastElementChild;
    }
  }

  activeArt.classList.add("active");
  id("viewerImg").src = activeArt.querySelector(".artwork").src;
}


// click events
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("btn--art") &&
  id("viewer").classList.contains("hidden")) {
    showViewer(e.target);
  }

  if (e.target === id("toggleNavigation")) {
    id("navigation").classList.toggle("hidden");
  }
  if (e.target === id("navScrollLeft")) idQuery("navigation", ".navigation__links").scrollBy(-scrollAmount, 0);
  if (e.target === id("navScrollRight")) idQuery("navigation", ".navigation__links").scrollBy(scrollAmount, 0);

  if (e.target.classList.contains("navigation__link")) e.target.scrollIntoView({container: "nearest", inline: "center", behavior: "smooth"});

  if (e.target.classList.contains("heading-3--dropdown")) toggleDropdown(e.target);

  if (e.target === id("viewer") || e.target === id("closeViewer")) hideViewer();

  if (e.target.classList.contains("btn--next")) changeImage(e.target, 1);
  if (e.target.classList.contains("btn--prev")) changeImage(e.target, 0);
})


// keyboard shortcuts
document.addEventListener("keydown", (e) => {
  if (!id("viewer").classList.contains("hidden")) {
    if (e.key === "Escape") hideViewer();
    if (e.key === "ArrowLeft") id("prevImg").click();
    if (e.key === "ArrowRight") id("nextImg").click();
  }

  if (e.target.classList.contains("heading-3--dropdown") &&
      e.key === "Enter") {
    toggleDropdown(e.target);
  }
})


// create navigation links and dividers
for(let i = 0; i < headings.length; i++) {
  let title = headings[i].textContent;
  headings[i].id = title;

  // make this junk better later
  if(i === 0) {
    idQuery("navigation", "ol").innerHTML += `
    <li><a href="#About" class="link navigation__link">About</a></li>
    <li aria-hidden="true"><hr class="divider divider-vertical"></li>
    `;
  } else {
    idQuery("navigation", "ol").innerHTML += `
    <li><a href="#${title}" class="link navigation__link">${title}</a></li>
    `;
    navigationLinks = idQueryAll("navigation", "a");
  }
}


// set image attributes, fade page in for coolness factor
window.onload = () => {
  for (img of document.querySelectorAll("img")) {
    img.draggable = false;
    img.loading = "lazy";
  }
  for (dropdown of document.querySelectorAll(".heading-3--dropdown")) {
    dropdown.tabIndex = 0;
  }
}