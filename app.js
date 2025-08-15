const maincontainer = document.querySelector(".main-container");
const thankscontainer = document.querySelector(".thanks-container");
const submitbutton = document.querySelector(".submit-btn");
const rating = document.getElementById("rating-btn")
const rates = rating.childNodes

const choice = document.querySelector('.choice');

submitbutton.addEventListener("click", ()=> {
    thankscontainer.classList.remove("hidden")
    maincontainer.style.display = "none"
})

rates.forEach((rate) => {
    rate.addEventListener("click", () => {
        choice.innerText = rate.innerText;
        console.log(choice)
    });
});

