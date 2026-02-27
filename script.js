// PASSWORD
const correctPassword = "champ123"; // Change this to whatever you want

function checkPassword() {
    const input = document.getElementById("passwordInput").value;
    const error = document.getElementById("errorMsg");

    if(input === correctPassword){
        document.getElementById("passwordPage").classList.add("hidden");
        document.getElementById("app").classList.remove("hidden");
    } else {
        error.textContent = "Wrong password! Try again.";
    }
}

// PREDICTION FUNCTION
function getPrediction() {
    let circle = document.getElementById("statusCircle");

    circle.innerHTML = "";
    circle.style.color = "#00ff66";

    setTimeout(() => {
        let random = (Math.random() * 10 + 1).toFixed(2);
        circle.innerHTML = random + "x";
    }, 2000);
}