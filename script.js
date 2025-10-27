const addCardBtn = document.getElementById("add-card-btn");
const board = document.getElementById("board");

let isDragging = false;
let offsetX, offsetY, currentCard;

// Function to create a new card
function createCard(x = 50, y = 50, text = "Double-click to edit") {
  const card = document.createElement("div");
  card.classList.add("card");
  card.style.left = `${x}px`;
  card.style.top = `${y}px`;
  card.setAttribute("draggable", "false");
  card.textContent = text;

  // Add delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("delete-btn");
  deleteBtn.innerHTML = "✖";
  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    card.remove();
  });

  card.appendChild(deleteBtn);

  // Double-click to edit text
  card.addEventListener("dblclick", () => {
    card.contentEditable = "true";
    card.focus();
  });

  // When losing focus, disable editing
  card.addEventListener("blur", () => {
    card.contentEditable = "false";
  });

  // Start dragging
  card.addEventListener("mousedown", (e) => {
    if (e.target.classList.contains("delete-btn")) return;
    isDragging = true;
    currentCard = card;
    offsetX = e.clientX - card.offsetLeft;
    offsetY = e.clientY - card.offsetTop;
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging || !currentCard) return;

    const rect = board.getBoundingClientRect();
    let x = e.clientX - offsetX;
    let y = e.clientY - offsetY;

    // Keep card inside the board
    const cardRect = currentCard.getBoundingClientRect();
    x = Math.max(rect.left, Math.min(rect.right - cardRect.width, x));
    y = Math.max(rect.top, Math.min(rect.bottom - cardRect.height, y));

    currentCard.style.left = `${x - rect.left}px`;
    currentCard.style.top = `${y - rect.top}px`;
  });

  document.addEventListener("mouseup", () => {
    isDragging = false;
    currentCard = null;
  });

  board.appendChild(card);
}

// Add new card button
addCardBtn.addEventListener("click", () => {
  createCard(Math.random() * 500, Math.random() * 300);
});
