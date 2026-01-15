let randomnum;
let result;
let inputElement;
let attempts = 0;

const genrandomnum = () => {
    randomnum = Math.floor(Math.random() * 100) + 1;
};

const playgame = () => {
    const guess = Number(inputElement.value);//when you input a number it is a string. 
attempts++;
    if (inputElement.value === "" || isNaN(guess)) {
        result.innerText = "Please enter a number.";
        return;
    }

    if (guess < 1 || guess > 100) {
        result.innerText = "INVALID NUMBER. Stay between 1 and 100.";
    } else if (guess < randomnum - 10) {
        result.innerText = "Too Low. Try Again!";
    } else if (guess > randomnum + 10) {
        result.innerText = "Too High. Try Again!";
    } else if (guess < randomnum) {
        result.innerText = "You are close! Still low.";
    } else if (guess > randomnum) {
        result.innerText = "You are close! Still high.";
    } else {
        result.innerText = "CONGRATULATIONS! YOU GUESSED THE NUMBER IN " + attempts + " ATTEMPTS.";
    }
};

const init = () => {
    result = document.querySelector("#message");
    inputElement = document.querySelector("#guess");
    const button = document.querySelector("#button");

    genrandomnum();
    button.addEventListener("click", playgame);
};

init();