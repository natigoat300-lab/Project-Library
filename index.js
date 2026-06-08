

const myLibrary = []

function Book(title, author, pages) {
    this.title = title;
    this.author = author;
    this.pages = pages;

}

const bTitle = document.querySelector("#title")
const bAuthor = document.querySelector("#author")
const bPages = document.querySelector("#number")


function addBookToLibrary(e) {
  // take params, create a book then store it in the array
  e.preventDefault();
  const title = bTitle.value;
  const author = bAuthor.value;
  const pages = bPages.value;

  const newBook = new Book(title, author, pages)
  myLibrary.push(newBook)

  console.log(myLibrary)
  
  
}
const addBooks = document.querySelector(".add")
addBooks.addEventListener("click", (e) => {
    if (bTitle.value !== "" && bAuthor.value !== "" && bPages.value !== "") {
        addBookToLibrary(e); 
    }
})
