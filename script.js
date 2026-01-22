const ENDPOINT = "https://striveschool-api.herokuapp.com/books";
const statusEl = document.getElementById("status");
const booksRow = document.getElementById("booksRow");

// Crea una colonna responsive: 1 col (xs), 2 (sm), 3 (md), 4 (lg+)
function createBookCol(book) {
  const col = document.createElement("div");
  col.className = "col-12 col-sm-6 col-md-4 col-lg-3";

  col.innerHTML = `
          <div class="card h-100 shadow-sm">
            <img
              src="${book.img}"
              class="card-img-top"
              alt="Copertina: ${escapeHtml(book.title)}"
              style="height: 320px; object-fit: cover;"
            />
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">${escapeHtml(book.title)}</h5>
              <p class="card-text fw-semibold mb-3">€ ${Number(book.price).toFixed(2)}</p>

              <button class="btn btn-outline-danger mt-auto js-discard" type="button">
                Scarta
              </button>
            </div>
          </div>
        `;

  // Gestione "Scarta": rimuove la card (colonna) dal DOM
  col.querySelector(".js-discard").addEventListener("click", () => {
    col.remove();
  });

  return col;
}

function escapeHtml(str) {
  return String(str).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}

async function loadBooks() {
  try {
    const res = await fetch(ENDPOINT, { method: "GET" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const books = await res.json();

    // Pulisce e riempie la griglia
    booksRow.innerHTML = "";
    books.forEach((book) => booksRow.appendChild(createBookCol(book)));

    // UI stato
    statusEl.classList.add("d-none");
    booksRow.classList.remove("d-none");
  } catch (err) {
    statusEl.className = "alert alert-danger";
    statusEl.textContent = "Errore nel caricamento dei libri. Riprova più tardi. (" + err.message + ")";
    booksRow.classList.add("d-none");
  }
}

loadBooks();
