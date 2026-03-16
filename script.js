const togriIsm = "samir";
const togriParol = "12345";


const loginModal = document.getElementById("loginModal");
const loginBtn = document.getElementById("loginBtn");
const ismInput = document.getElementById("ismInput");
const parolInput = document.getElementById("parolInput");
const errorMsg = document.getElementById("errorMsg");


loginBtn.addEventListener("click", () => {
    const ism = ismInput.value.trim();
    const parol = parolInput.value.trim();

    if (ism === togriIsm && parol === togriParol) {
        loginModal.style.display = "none"; 
    } else {
        errorMsg.textContent = "Ism yoki parol hato!";
    }
});



const slides = document.querySelector(".slides");
const slide = document.querySelectorAll(".slide");

let index = 0;

document.querySelector(".next").onclick = () => {

index++;

if(index >= slide.length) index = 0;

slides.style.transform = `translateX(-${index*100}%)`;

};

document.querySelector(".prev").onclick = () => {

index--;

if(index < 0) index = slide.length-1;

slides.style.transform = `translateX(-${index*100}%)`;

};

document.querySelectorAll(".heart").forEach(h=>{

h.addEventListener("click",()=>{

h.innerHTML = h.innerHTML==="♡" ? "♥" : "♡";
h.style.color="red";

})

})