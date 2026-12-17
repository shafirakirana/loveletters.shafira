
// ===== LANDING PAGE =====
const openButton = document.getElementById("openButton");

if (openButton) {
    openButton.addEventListener("click", () => {
        window.location.href = "letter.html";
    });
}

// ===== PIN PAGE =====
const pinInput = document.getElementById("pinInput");
const submitPin = document.getElementById("submitPin");
const pinMessage = document.getElementById("pinMessage");
const pinBoxes = document.querySelectorAll(".pin-box");

const secretPIN = "1125";

if (pinInput && submitPin) {

    function updatePINDisplay() {
        const value = pinInput.value;

        pinBoxes.forEach((box, index) => {
            box.textContent = value[index] ? "•" : "";
            box.classList.toggle("active", index === value.length && value.length < 4);
        });
    }

    pinInput.addEventListener("input", () => {
        pinInput.value = pinInput.value.replace(/\D/g, "").slice(0, 4);
        updatePINDisplay();
        pinMessage.textContent = "";
    });

    pinBoxes.forEach(box => {
        box.addEventListener("click", () => pinInput.focus());
    });

    submitPin.addEventListener("click", () => {
        if (pinInput.value.length !== 4) {
            pinMessage.textContent = "Please enter all four numbers.";
            return;
        }

        if (pinInput.value === secretPIN) {
            pinMessage.textContent = "The letter is waiting for you";

            setTimeout(() => {
                window.location.href = "envelope.html";
            }, 900);

        } else {
            pinMessage.textContent = "Not quite... try again";
            pinInput.value = "";
            updatePINDisplay();

            document.querySelector(".pin-card").classList.remove("wrong-pin");

            void document.querySelector(".pin-card").offsetWidth;

            document.querySelector(".pin-card").classList.add("wrong-pin");
        }
    });
}
