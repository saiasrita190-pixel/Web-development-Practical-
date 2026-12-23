const helloBtn = document.getElementById("helloBtn");
const helloMessage = document.getElementById("helloMessage");

helloBtn.addEventListener("click", () => {
    helloMessage.textContent = "Thanks for visiting Sai's portfolio! Let's build something cool.";
});