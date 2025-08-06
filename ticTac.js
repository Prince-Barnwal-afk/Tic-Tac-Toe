let buttons = document.querySelectorAll(".box");
let ref_but = document.querySelector("#ref");
let game_but = document.querySelector("#new_but");
let msg_container = document.querySelector(".win");
let msg = document.querySelector("#msg");

let turnX = true;

let winning_combo = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

buttons.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnX === true) {
            box.innerText = "X";
            turnX = false;
        } else {
            box.innerText = "O";
            turnX = true;
        }
        box.disabled = true;
        checkWinner();
    })
})

let disableBox = () => {
    buttons.forEach((box) => box.disabled = true);
};

let enablebox = () => {
    buttons.forEach((box) => {
        box.disabled = false;
        box.innerText = "";

    })
};

let showWinner = (winner) => {
    msg.innerText = `Winner is ${winner}`;
    msg_container.classList.remove("hide");
    disableBox();
}

let checkWinner = () => {
    for (combo of winning_combo) {
        position1 = buttons[combo[0]].innerText;
        position2 = buttons[combo[1]].innerText;
        position3 = buttons[combo[2]].innerText;

        if (position1 !== "" && position2 !== "" && position3 !== "") {
            if (position1 === position2 && position2 === position3) {
                console.log(`Winner! ${position1}`);
                showWinner(position1);
            }
        }
    }

};

let reset = () => {
    turnX = true;
    enablebox();
    msg_container.classList.add("hide");
}

ref_but.addEventListener("click", reset);
game_but.addEventListener("click", reset);