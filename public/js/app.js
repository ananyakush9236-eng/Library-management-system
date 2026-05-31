 const form = document.getElementById("bookForm");
const bookList = document.getElementById("bookList");
const search = document.getElementById("search");


// FETCH ALL BOOKS
async function fetchBooks() {

    const response = await fetch("/api/books");

    const books = await response.json();

    displayBooks(books);

    document.getElementById("totalBooks").innerText = books.length;
}


// DISPLAY BOOKS
function displayBooks(books) {

    bookList.innerHTML = "";

    books.forEach((book) => {

        const div = document.createElement("div");

        div.classList.add("book-card");

        div.innerHTML = `
        
            <h2>${book.title}</h2>

            <p><b>Author:</b> ${book.author}</p>

            <p><b>Category:</b> ${book.category}</p>

            <p><b>Quantity:</b> ${book.quantity}</p>

            <button onclick="deleteBook('${book._id}')">
                Delete
            </button>

        `;

        bookList.appendChild(div);
    });
}


// ADD BOOK
if(form){

    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        const title = document.getElementById("title").value;

        const author = document.getElementById("author").value;

        const category = document.getElementById("category").value;

        const quantity = document.getElementById("quantity").value;

        await fetch("/api/books", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title,
                author,
                category,
                quantity
            })

        });

        form.reset();

        fetchBooks();

    });

}


// DELETE BOOK
async function deleteBook(id){

    await fetch(`/api/books/${id}`, {

        method: "DELETE"

    });

    fetchBooks();
}


// SEARCH BOOK
if(search){

    search.addEventListener("keyup", async () => {

        const response = await fetch("/api/books");

        const books = await response.json();

        const filteredBooks = books.filter((book) => {

            return book.title
                .toLowerCase()
                .includes(search.value.toLowerCase());

        });

        displayBooks(filteredBooks);

    });

}


// PAGE LOAD
fetchBooks();