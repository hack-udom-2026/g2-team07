const input = document.querySelector("input");
const button = document.querySelector("button");
const list = document.querySelector("ul");

function setupItem(item, data) {
  item.textContent = "";
  item.dataset.id = data.id;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = data.done;
  checkbox.addEventListener("click", (event) => event.stopPropagation());
  checkbox.addEventListener("change", async () => {
    await fetch(`/api/items/${data.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ done: checkbox.checked }),
    });
    loadItems();
  });
  item.appendChild(checkbox);

  const label = document.createElement("span");
  label.textContent = data.title;
  item.appendChild(label);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "ลบ";
  deleteButton.addEventListener("click", async (event) => {
    event.stopPropagation();
    await fetch(`/api/items/${data.id}`, { method: "DELETE" });
    loadItems();
  });
  item.appendChild(deleteButton);

  list.appendChild(item);
}

async function loadItems() {
  const response = await fetch("/api/items");
  const items = await response.json();
  list.textContent = "";
  items.forEach((data) => {
    const item = document.createElement("li");
    setupItem(item, data);
  });
}

loadItems();

button.addEventListener("click", async () => {
  const text = input.value.trim();
  if (text === "") return;

  await fetch("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: text }),
  });
  input.value = "";
  loadItems();
});

list.addEventListener("click", async (event) => {
  const item = event.target.closest("li");
  if (!item) return;

  const label = item.querySelector("span");
  const newText = prompt("แก้ชื่อการบ้าน", label.textContent);
  if (newText === null) return;

  const trimmed = newText.trim();
  if (trimmed === "") return;

  await fetch(`/api/items/${item.dataset.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: trimmed }),
  });
  loadItems();
});
