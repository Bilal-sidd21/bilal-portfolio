const words = [
    "Front-End Developer",
    "Python Developer",
    "Building Modern Websites",
    "web Security Learner"
];

let wordIndex = 0;
let letterIndex = 0;

const typing = document.getElementById("typing");

function typeWord(){

    if(letterIndex < words[wordIndex].length){

        typing.textContent += words[wordIndex].charAt(letterIndex);

        letterIndex++;

        setTimeout(typeWord,100);

    }else{

        setTimeout(deleteWord,1500);

    }

}

function deleteWord(){

    if(letterIndex > 0){

        typing.textContent = words[wordIndex].substring(0,letterIndex-1);

        letterIndex--;

        setTimeout(deleteWord,50);

    }else{

        wordIndex++;

        if(wordIndex >= words.length){

            wordIndex = 0;
        }

        setTimeout(typeWord,300);

    }

}

typeWord();
// Scroll Reveal

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

hiddenElements.forEach((el)=>observer.observe(el));
const topBtn = document.getElementById("topBtn");

// Show button when user scrolls
window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";

    }

});

// Scroll to top
topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});