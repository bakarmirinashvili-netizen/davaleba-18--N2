const colorContainer = document.querySelector("#colorContainer");
const history = document.querySelector("#history");

const buttons = document.querySelectorAll("button");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const selectedColor = button.id;
    colorContainer.style.backgroundColor = selectedColor;

    const colorSquare = document.createElement("div");
    colorSquare.classList.add("history-item");
    colorSquare.style.backgroundColor = selectedColor;

    history.appendChild(colorSquare);
  });
});
