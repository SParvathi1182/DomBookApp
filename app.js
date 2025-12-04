// Image URL for all books
const IMAGE_URL =
  "https://m.media-amazon.com/images/I/71ZB18P3inL._SY522_.jpg";

// State: list of books
let books = [];
let currentSort = null; // "asc" | "desc" | null

// DOM elements
const bookForm = document.getElementById("bookForm");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const categorySelect = document.getElementById("category");

const sortAZBtn = document.getElementById("sortAZ");
const sortZABtn = document.getElementById("sortZA");
const filterSelect = document.getElementById("filterCategory");
const booksContainer = document.getElementById("booksContainer");

// ---------- Helper: render UI ----------
function renderBooks() {
  // Filter
  let list = [...books];
  const filterValue = filterSelect.value;
  if (filterValue !== "All") {
    list = list.filter((book) => book.category === filterValue);
  }

  // Sort
  if (currentSort === "asc") {
    list.sort((a, b) => a.title.localeCompare(b.title));
  } else if (currentSort === "desc") {
    list.sort((a, b) => b.title.localeCompare(a.title));
  }

  // Clear container
  booksContainer.innerHTML = "";

  // Create cards
  list.forEach((book) => {
    const card = document.createElement("div");
    card.className = "book-card";

    const img = document.createElement("img");
    img.src = book.imageUrl;
    img.alt = book.title;

    const titleEl = document.createElement("div");
    titleEl.className = "book-title";
    titleEl.textContent = book.title;

    const authorEl = document.createElement("div");
    authorEl.className = "book-author";
    authorEl.textContent = "Author: " + book.author;

    const categoryEl = document.createElement("div");
    categoryEl.className = "book-category";
    categoryEl.textContent = "Category: " + book.category;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
      // Remove from array and re-render
      books = books.filter((b) => b.id !== book.id);
      renderBooks();
    });

    card.appendChild(img);
    card.appendChild(titleEl);
    card.appendChild(authorEl);
    card.appendChild(categoryEl);
    card.appendChild(deleteBtn);

    booksContainer.appendChild(card);
  });
}

// ---------- Events ----------

// Add Book
if (bookForm) {
  bookForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = titleInput.value.trim();
    const author = authorInput.value.trim();
    const category = categorySelect.value;

    if (!title || !author || !category) {
      alert("Please fill in all fields.");
      return;
    }

    const newBook = {
      id: Date.now(), // simple unique id
      title,
      author,
      category,
      imageUrl: IMAGE_URL
    };

    books.push(newBook);

    // Clear inputs
    titleInput.value = "";
    authorInput.value = "";
    categorySelect.value = "";

    // Re-render UI
    renderBooks();
  });
}

// Sort buttons
if (sortAZBtn) {
  sortAZBtn.addEventListener("click", () => {
    currentSort = "asc";
    renderBooks();
  });
}

if (sortZABtn) {
  sortZABtn.addEventListener("click", () => {
    currentSort = "desc";
    renderBooks();
  });
}

// Filter dropdown
if (filterSelect) {
  filterSelect.addEventListener("change", () => {
    renderBooks();
  });
}

// Initial render (empty state)
renderBooks();
