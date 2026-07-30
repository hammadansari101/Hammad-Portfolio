
// Typing Animation

const words = [
    "IT Student",
    "Frontend Developer",
    "Computer Enthusiast",
    "Technology Explorer"
];


let wordIndex = 0;
let charIndex = 0;
let typingElement = document.getElementById("typing");


function type(){

    if(charIndex < words[wordIndex].length){

        typingElement.textContent += words[wordIndex].charAt(charIndex);

        charIndex++;

        setTimeout(type,100);

    }

    else{

        setTimeout(erase,1500);

    }

}


function erase(){

    if(charIndex > 0){

        typingElement.textContent =
        words[wordIndex].substring(0,charIndex-1);

        charIndex--;

        setTimeout(erase,60);

    }

    else{

        wordIndex++;

        if(wordIndex >= words.length){

            wordIndex = 0;

        }

        setTimeout(type,500);

    }

}


type();





// Scroll Reveal Effect


const sections = document.querySelectorAll(".section");


window.addEventListener("scroll",()=>{


sections.forEach(section=>{


let position =
section.getBoundingClientRect().top;


if(position < window.innerHeight - 100){

section.style.opacity="1";
section.style.transform="translateY(0)";

}


});


});





// Initial animation settings


sections.forEach(section=>{

section.style.opacity="0";

section.style.transform="translateY(50px)";

section.style.transition="1s";

});