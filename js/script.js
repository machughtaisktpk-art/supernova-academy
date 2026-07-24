// Welcome Message
window.onload = function () {
    console.log("Welcome to SuperNova Academy Sialkot");
};

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Back to Top Button
const topButton = document.createElement("button");
topButton.innerHTML = "↑";
topButton.id = "topBtn";
document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "20px";
topButton.style.right = "20px";
topButton.style.padding = "12px 16px";
topButton.style.fontSize = "20px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#FFD700";
topButton.style.color = "#000";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.boxShadow = "0 5px 10px rgba(0,0,0,.3)";

window.onscroll = function () {

    if (document.documentElement.scrollTop > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

};

topButton.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

// Hero Button Alert
const btn = document.querySelector(".btn");

if (btn) {

    btn.addEventListener("click", function () {

        alert("Welcome to SuperNova Academy Sialkot!");

    });

}

// Card Hover Animation
const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseover", () => {

        card.style.transform = "scale(1.05)";

    });

    card.addEventListener("mouseout", () => {

        card.style.transform = "scale(1)";

    });

});
