let quotes = [];

const quoteInput = document.getElementById("quote-input");
const colorInput = document.getElementById("color-input");
const addQuoteBtn = document.getElementById("add-quote-btn");
const quoteList = document.getElementById("quote-list");

loadQuotesFromStorage();
renderQuotes();

addQuoteBtn.addEventListener("click", addQuote);

quoteInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addQuote();
  }
});

quoteList.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete-btn")) {
    const index = event.target.dataset.index;
    deleteQuote(index);
  }
});


function addQuote() {
  const text = quoteInput.value.trim();

  if (text === "") {
    alert("Please type a quote before adding.");
    return;
  }

  quotes.push({
    text: text,
    color: colorInput.value
  });

  saveQuotesToStorage();
  renderQuotes();

  quoteInput.value = "";
  quoteInput.focus();
}

function deleteQuote(index) {
  quotes.splice(index, 1);
  saveQuotesToStorage();
  renderQuotes();
}

function renderQuotes() {
  quoteList.innerHTML = "";

  quotes.forEach(function (quoteObj, index) {
    const li = document.createElement("li");
    li.className = "quote-item";

    li.style.background = quoteObj.color;

    const span = document.createElement("span");
    span.textContent = quoteObj.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.dataset.index = index;

    li.appendChild(span);
    li.appendChild(deleteBtn);
    quoteList.appendChild(li);
  });
}

function saveQuotesToStorage() {
  localStorage.setItem("quotes", JSON.stringify(quotes));
}

function loadQuotesFromStorage() {
  const stored = localStorage.getItem("quotes");
  if (stored) {
    quotes = JSON.parse(stored);
  }
}
