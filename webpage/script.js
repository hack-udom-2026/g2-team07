// JavaScript: สิ่งที่เกิดขึ้นตอนกด
const input = document.querySelector("input");
const button = document.querySelector("button");
const list = document.querySelector("ul");

function setupItem(item, text) {
  const label = document.createElement("span");
  label.textContent = text;
  item.textContent = "";
  item.appendChild(label);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "ลบ";
  deleteButton.addEventListener("click", (event) => {
    event.stopPropagation();
    item.remove();
  });
  item.appendChild(deleteButton);

  list.appendChild(item);
}

list.querySelectorAll("li").forEach((item) => setupItem(item, item.textContent));

button.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;

  const item = document.createElement("li");
  setupItem(item, text);
  input.value = "";
});

list.addEventListener("click", (event) => {
  const item = event.target.closest("li");
  if (!item) return;

  const label = item.querySelector("span");
  const newText = prompt("แก้ชื่อการบ้าน", label.textContent);
  if (newText === null) return;

  const trimmed = newText.trim();
  if (trimmed !== "") label.textContent = trimmed;
});
