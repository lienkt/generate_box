const form = document.getElementById("box-form");
const input = document.getElementById("boxCount");
const result = document.getElementById("result");

function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

function createBox(index) {
  const div = document.createElement("div");
  div.className =
    "w-24 h-24 bg-[antiquewhite] flex items-center justify-center font-semibold cursor-pointer rounded-lg shadow-md transition-colors";
  div.textContent = `Box #${index}`;

  div.addEventListener("click", () => {
    div.style.backgroundColor = getRandomColor();
  });

  return div;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = parseInt(input.value, 10);
  result.innerHTML = "";

  if (!value || value === 0) {
    result.textContent = "no box";
    return;
  }

  if (value > 128) {
    alert("Value must be between 1 and 128");
    return;
  }

  for (let i = 1; i <= value; i++) {
    const box = createBox(i);
    result.appendChild(box);
  }
});
