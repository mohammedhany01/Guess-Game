let Congratulations = document.getElementById("Congratulations");
let GameOver = document.getElementById("GameOver"); // ✅ FIXED ID
let Answer = document.getElementById("Answer");
let Score = document.getElementById("Score");
let Chances = document.getElementById("Chances");
let input = document.getElementById("input");
let Submit = document.getElementById("Submit");
let Reset = document.getElementById("Reset");

let myscore = 0;
let mychance = 5;
let Random = GenerateNumber();

function GenerateNumber() {
    return Math.floor(Math.random() * 21);
}

Submit.addEventListener("click", function () {
    let UserGuess = parseInt(input.value);

    if (UserGuess < 0 || UserGuess > 20 || isNaN(UserGuess)) {
        alert("Please Enter Number Between 0 and 20");
        return;
    }

    if (UserGuess === Random) {
        myscore++;
        Score.innerHTML = myscore;

        Congratulations.style.display = "block";
        GameOver.style.display = "none";

        Random = GenerateNumber();
    } else {
        mychance--;
        Chances.innerHTML = mychance;

        if (mychance === 0) {
            GameOver.style.display = "block";
            Answer.style.display = "block";
            Answer.innerHTML = "The Number Was " + Random;
            Submit.disabled = true;
            Congratulations.style.display = "none"; // ✅ ADD THIS
            input.disabled = true;
            Reset.style.display = "block"
        }
    }

    input.value = "";
});

Reset.addEventListener("click", function () {
    myscore = 0;
    mychance = 5;
    Random = GenerateNumber();

    Score.innerHTML = myscore;
    Chances.innerHTML = mychance;

    Congratulations.style.display = "none";
    GameOver.style.display = "none";
    Answer.style.display = "none";

    Submit.disabled = false;
    input.value = "";
});
Reset.addEventListener("click", function () {
    location.reload()
})