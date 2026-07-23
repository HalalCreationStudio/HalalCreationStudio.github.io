/*
==========================================================
HC Studio Website v1.0
Halal Creation Studio
script.js
==========================================================
*/

"use strict";

/* ==========================================================
   ELEMENTS
========================================================== */

const body = document.body;

const themeSelect =
document.getElementById("themeSelect");

const menuButton =
document.getElementById("menuButton");

const navLinks =
document.querySelector(".nav-links");

const sections =
document.querySelectorAll("section");

/* ==========================================================
   DEFAULT THEME
========================================================== */

const savedTheme =
localStorage.getItem("theme") || "dark";

body.classList.add(savedTheme);

themeSelect.value = savedTheme;

/* ==========================================================
   THEME SWITCHER
========================================================== */

themeSelect.addEventListener("change", () => {

    body.classList.remove(
        "dark",
        "light",
        "hacker"
    );

    body.classList.add(
        themeSelect.value
    );

    localStorage.setItem(
        "theme",
        themeSelect.value
    );

});

/* ==========================================================
   UI CHANGER Config
========================================================== */

const uiSelect =
document.getElementById("uiSelect");


/* ==========================================================
   UI SWITCHER
========================================================== */

uiSelect.addEventListener("change",()=>{

    body.classList.remove(
        "classic-ui",
        "jelly-ui"
    );

    body.classList.add(
        uiSelect.value + "-ui"
    );

    localStorage.setItem(
        "ui",
        uiSelect.value
    );

});


/* ==========================================================
   DEFAULT UI
========================================================== */

const savedUI =
localStorage.getItem("ui") || "classic";

body.classList.add(
    savedUI + "-ui"
);

uiSelect.value = savedUI;


/* ==========================================================
   FADE ANIMATION
========================================================== */

const observer =
new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.2
});

sections.forEach(section=>{

    section.classList.add("fade-up");

    observer.observe(section);

});

/* ==========================================================
   MOBILE MENU
========================================================== */

menuButton.addEventListener("click",()=>{

    navLinks.classList.toggle("mobile-open");

});

/* ==========================================================
   CLOSE MOBILE MENU
========================================================== */

document
.querySelectorAll(".nav-links a")
.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove(
            "mobile-open"
        );

    });

});

/* ==========================================================
   ACTIVE NAVIGATION
========================================================== */

const navItems =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;
        const height = section.offsetHeight;

        if (scrollY >= top && scrollY < top + height) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/* ==========================================================
   NAVBAR SCROLL EFFECT
========================================================== */

const navbar =
document.querySelector(".navbar");

const navbarShell =
document.querySelector(".navbar-shell");


window.addEventListener("scroll",()=>{

    const scrolled = window.scrollY > 60;


    navbar.classList.toggle(
        "scrolled",
        scrolled
    );


    navbarShell.classList.toggle(
        "scrolled",
        scrolled
    );

});


/* ==========================================================
   SMOOTH SCROLL
========================================================== */

navItems.forEach(link=>{

    link.addEventListener("click",e=>{

        e.preventDefault();

        const target =
        document.querySelector(
            link.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});




// /* ==========================================================
//    wobble!
// ========================================================== */

let detached = false;

window.addEventListener("scroll", () => {

    const shouldDetach = window.scrollY > 60;

    navbar.classList.toggle("scrolled", shouldDetach);
    navbarShell.classList.toggle("scrolled", shouldDetach);

    if (body.classList.contains("jelly-ui") && shouldDetach && !detached) {
        
        // Remove existing animation
        navbarShell.classList.remove("jelly-wobble");
        
        // Force reflow
        void navbarShell.offsetHeight;
        
        // Add wobble class to shell (which triggers animation on inner navbar)
        navbarShell.classList.add("jelly-wobble");

        setTimeout(() => {
            navbarShell.classList.remove("jelly-wobble");
        }, 850);
    }

    detached = shouldDetach;

});



/* ==========================================================
   NEWTON'S FIRST LAW – SQUASH ON SCROLL (All Interactables)
========================================================== */

let lastScrollY = window.scrollY;
let lastTime = Date.now();
let squash = 1;
let resetTimer = null;

function updateSquash() {
    const now = Date.now();
    const dt = Math.max(now - lastTime, 16);
    const dy = window.scrollY - lastScrollY;
    const velocity = dy / dt; // pixels per ms

    // Clamp velocity
    const absVel = Math.min(Math.abs(velocity), 5.0);
    // Quadratic mapping: max 30% squash (0.70) at max velocity
    const normalized = absVel / 5.0;
    const compression = normalized * normalized * 0.30;
    squash = 1 - compression;
    squash = Math.max(0.70, squash); // clamp to 0.70 minimum

    document.body.style.setProperty('--squash', squash);

    lastScrollY = window.scrollY;
    lastTime = now;
    requestAnimationFrame(updateSquash);
}

updateSquash();

// Spring back when scrolling stops
window.addEventListener('scroll', () => {
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
        document.body.style.setProperty('--squash', 1);
    }, 150);
});



/* ==========================================================
   HACKER MODE
========================================================== */

function hackerGreeting(){

    if(!body.classList.contains("hacker")) return;

    console.clear();

    console.log(`
██╗  ██╗ ██████╗
██║  ██║██╔════╝
███████║██║     
██╔══██║██║     
██║  ██║╚██████╗
╚═╝  ╚═╝ ╚═════╝

Halal Creation Studio

Access Granted.
`);

}

themeSelect.addEventListener(
"change",
hackerGreeting
);

hackerGreeting();

/* ==========================================================
   PAGE LOADED
========================================================== */

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});

/* ==========================================================
   CONSOLE MESSAGE
========================================================== */

console.log(

"%cWelcome to HC Studio!",
"font-size:18px;color:#22D3EE;font-weight:bold"

);

console.log(

"%cIf you're reading this, you're probably a developer. Welcome! 🚀",
"color:#888;font-size:13px;"

);
