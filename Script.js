let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#rst");
let ngame = document.querySelector("#newgame");
let msgContainer = document.querySelector(".winner");
let msg = document.querySelector(".msg");
let turn = true;
let arr = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6]
]
let checkwin = true;
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.innerText === "") {   //prevent overwrite
      if (turn) {
        box.innerText = 'X';
        turn = false;
      } else {
        box.innerText = 'O';
        turn = true;
      }
      checkwinner();
    }
  });
});
const desable = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
}
const winner = (pattn) => {
  msg.innerText = `Congratulation , Player ${pattn} Win Game`;
  msgContainer.classList.remove("msg");
  desable();
}
const checkwinner = () => {
  for (let Pattern of arr) {
    let patrnval1 = boxes[Pattern[0]].innerText;
    let patrnval2 = boxes[Pattern[1]].innerText;
    let patrnval3 = boxes[Pattern[2]].innerText;
    if (patrnval1 !== "" && patrnval2 !== "" && patrnval3 !== "") {
      if (patrnval1 === patrnval2 && patrnval2 === patrnval3) {
        console.log("You Win");
        checkwin = false;
        winner(patrnval1);
      }
    }
  }
}
const enable = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
}

rst.addEventListener("click", () => {
  if (checkwin) {
    turn = true;
    enable();
  }
})

ngame.addEventListener("click", () => {
  if (!checkwin) {
    turn = true;
    enable();
    msgContainer.classList.add("msg");
    checkwin=true;
  }
})

