const text = "Hello, I'm ";
const name = "Elton";

let index = 0;

function typeText(){

if(index < text.length){

document.getElementById("typed-text").innerHTML += text.charAt(index);

index++;

setTimeout(typeText,80);

}

else{

typeName();

}

}

typeText();



function typeName(){

let i = 0;

function type(){

if(i < name.length){

document.getElementById("name").innerHTML += name.charAt(i);

i++;

setTimeout(type,90);

}

else{

setTimeout(startGiggle,500);

}

}

type();

}



function startGiggle(){

document.querySelector(".typing").classList.add("giggle");

setTimeout(showTagline,2000);

}



function showTagline(){

document.getElementById("tagline").classList.add("show");

setTimeout(showButton,1200);

}



function showButton(){

document.getElementById("exploreBtn").classList.add("show");

}



function scrollToSection(){

document.getElementById("about").scrollIntoView({
behavior:"smooth"
});

}



/* ----------- SCROLL REVEAL ----------- */

const sections = document.querySelectorAll(".section");

function revealSections(){

const triggerBottom = window.innerHeight * 0.8;

sections.forEach(section => {

const sectionTop = section.getBoundingClientRect().top;

if(sectionTop < triggerBottom){

section.classList.add("active");

}

});

}

window.addEventListener("scroll", revealSections);

revealSections();