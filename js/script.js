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

window.addEventListener("scroll",()=>{

    navbar.classList.toggle(
        "scrolled",
        window.scrollY>60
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
//    HACKER MODE
// ========================================================== */

// function hackerGreeting(){

//     if(!body.classList.contains("hacker")) return;

//     console.clear();

//     console.log(`
// ██╗  ██╗ ██████╗
// ██║  ██║██╔════╝
// ███████║██║     
// ██╔══██║██║     
// ██║  ██║╚██████╗
// ╚═╝  ╚═╝ ╚═════╝

// Halal Creation Studio

// Access Granted.
// `);

// }

// themeSelect.addEventListener(
// "change",
// hackerGreeting
// );

// hackerGreeting();

// /* ==========================================================
//    PAGE LOADED
// ========================================================== */

// window.addEventListener("load",()=>{

//     document.body.classList.add("loaded");

// });

// /* ==========================================================
//    CONSOLE MESSAGE
// ========================================================== */

// console.log(

// "%cWelcome to HC Studio!",
// "font-size:18px;color:#22D3EE;font-weight:bold"

// );

// console.log(

// "%cIf you're reading this, you're probably a developer. Welcome! 🚀",
// "color:#888;font-size:13px;"

// );
