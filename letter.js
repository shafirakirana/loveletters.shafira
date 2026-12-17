
const letters = [
    {
        date: "OUR FIRST MEET — 01",
        title: "♌︎ to ♎︎",
        content: "Dear, ♎︎ \n Have you ever think about how our conversation begin? \n we talk a lot about uang kas, capres, capybara and LOT.. and do you know? at first, i think you kinda weird because you always reply my absurd topic, now.. i'm gratefull because you always reply that.. cz it means that i can tell everything to you!",
        signature: "thanks a lot, ♎︎",
    },
    {
        date: "TO THANK YOU — 02",
        title: "A thought,",
        content: "SoOooO.. \nI wanna say thanks a LOT because you always here by my side, everytime i need you, everytime it feels heavy.\n i probably will never thank you enough for your existence in my life ♎︎, whatever form of you that being with me.. i will always thank you for literally everytthing. The smallest to the biggest thing you have done to me, to people around you, and to yourself. I thank you for that all, thank you for treating me with so much gentleness and softness i didnt even think i needed",
        signature: "– ♌︎"
    },
    {
        date: "UNSPOKEN BEFORE — 03",
        title: "Lastly,",
        content: "I just want to tell you.. thank you for coming into my life. You actually making me smile and laugh. Thank you for being understanding, thank you for being my biggest support and thank you for caring about me. I really appreciate it. For all the days that you made me feel loved and appreciated I am out of words to tell how grateful I am to have you as my bestfriend. soo goodluck with whatever you have going on. you got this and I hope something really good happens to you, you deserve it.",
        signature: "with love"
    }
];

let currentPage = 0;

const pageNumber = document.getElementById("pageNumber");
const totalPages = document.getElementById("totalPages");
const letterDate = document.getElementById("letterDate");
const letterTitle = document.getElementById("letterTitle");
const letterContent = document.getElementById("letterContent");
const letterSignature = document.getElementById("letterSignature");

const prevButton = document.getElementById("prevLetter");
const nextButton = document.getElementById("nextLetter");
const paper = document.getElementById("letterPaper");

totalPages.textContent = String(letters.length).padStart(2, "0");

function showLetter(index) {
    const letter = letters[index];

    pageNumber.textContent = String(index + 1).padStart(2, "0");
    letterDate.textContent = letter.date;
    letterTitle.textContent = letter.title;
    letterContent.textContent = letter.content;
    letterSignature.textContent = letter.signature;

    prevButton.disabled = index === 0;
    nextButton.textContent =
        index === letters.length - 1
            ? "FINISH ⋆˚꩜｡"
            : "NEXT LETTER →";
}

function changePage(direction) {
    const nextPage = currentPage + direction;

    if (nextPage < 0 || nextPage >= letters.length) {
        return;
    }

    currentPage = nextPage;

    paper.classList.remove("page-turn");
    void paper.offsetWidth;
    paper.classList.add("page-turn");

    showLetter(currentPage);
}

prevButton.addEventListener("click", () => {
    changePage(-1);
});

const endingOptions = document.getElementById("endingOptions");
const backHome = document.getElementById("backHome");
const readAgain = document.getElementById("readAgain");

nextButton.addEventListener("click", () => {
    if (currentPage === letters.length - 1) {
        document.querySelector(".letter-navigation").style.display = "none";
        endingOptions.classList.add("show");
        return;
    }

    changePage(1);
});

backHome.addEventListener("click", () => {
    window.location.href = "loveletter.html";
});

readAgain.addEventListener("click", () => {
    currentPage = 0;
    endingOptions.classList.remove("show");
    document.querySelector(".letter-navigation").style.display = "flex";
    showLetter(currentPage);
});

showLetter(currentPage);
// ===== BACKGROUND MUSIC =====

const backgroundMusic = document.getElementById("backgroundMusic");

if (backgroundMusic) {
    backgroundMusic.volume = 0.35;

    document.addEventListener("click", function startMusic() {
        backgroundMusic.play()
            .then(() => {
                console.log("Music playing!");
            })
            .catch(error => {
                console.log("Music error:", error);
            });
    }, { once: true });
}