
const myLibrary = [];

function Book(title, author, pages, id) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.id = id;
}
const myBooks = document.querySelector(".books");
const bTitle = document.querySelector("#title");
const bAuthor = document.querySelector("#author");
const bPages = document.querySelector("#number");

function addBookToLibrary(e) {
  e.preventDefault();
  const title = bTitle.value;
  const author = bAuthor.value;
  const pages = bPages.value;
  const id = crypto.randomUUID();
  const newBook = new Book(title, author, pages, id);
  myLibrary.push(newBook);

}
// modal
const modal = document.getElementById('modal');
const Dtitle = document.getElementById('Dtitle')
const Dauthor = document.getElementById('Dauthor')
const Dpages = document.getElementById('Dpages')
//close button
const closeBtn = document.getElementById('closeBtn')



function displayBooks() {
    myBooks.innerHTML = "";
    myLibrary.forEach((book) => {
        // card container
        const cardContainer = document.createElement('div');
        myBooks.append(cardContainer);
        cardContainer.classList.add("card-container");
        
        // Title
        const bTitleFolder = document.createElement("div");
        cardContainer.append(bTitleFolder);
        bTitleFolder.textContent = book.title;  
        
        // books object container
        const cards = document.createElement('div');
        cardContainer.append(cards);
        cards.classList.add("cards");

        // questions about book
        const aboutBook = document.createElement('div');
        cards.append(aboutBook);
        aboutBook.classList.add("aboutBook");
        
        // ask author
        const askAuthorName = document.createElement("div");
        aboutBook.append(askAuthorName);
        askAuthorName.textContent = "Author:";

        // ask total page
        const askTotalPage = document.createElement("div");
        aboutBook.append(askTotalPage);
        askTotalPage.textContent = "Pages:";
        
        // ask status
        const askStatus = document.createElement("div");
        aboutBook.append(askStatus);
        askStatus.textContent = "Status:";
        
        // books value
        const bookValue = document.createElement('div');
        cards.append(bookValue);
        bookValue.classList.add("bookValue");
        
        // author value
        const bAuthorFolder = document.createElement("div");
        bookValue.append(bAuthorFolder);
        bAuthorFolder.textContent = book.author;
        
        // pages value
        const bPagesFolder = document.createElement("div");
        bookValue.append(bPagesFolder);
        bPagesFolder.textContent = book.pages;
        
        // status read or not
        const status = document.createElement("div");
        bookValue.append(status);
        status.textContent = "read or not";
        
        // btn container
        const btns = document.createElement("div");
        cardContainer.append(btns);
        btns.classList.add("btns");
        
        // Edit btn
        const editBtn = document.createElement("button");
        btns.append(editBtn);
        editBtn.textContent = "Edit";
        editBtn.classList.add("editBtn")
        editBtn.addEventListener("click", () => {
            Dtitle.value = book.title;
            Dauthor.value = book.author;
            Dpages.value = book.pages;
            modal.showModal();
        
            

        })
        closeBtn.addEventListener("click", (e) => {
            e.preventDefault();
            modal.close();
        })
        const updateBtn = document.getElementById('updateBtn')
        updateBtn.setAttribute("data-number", book.id);
        updateBtn.addEventListener("click", (e) => {
            e.preventDefault();
            bTitle.value = Dtitle.value;
            bAuthor.value = Dauthor.value;
            bPages.value = Dpages.value;
            const idToFind = e.target.dataset.number;
            const indexToRemove = myLibrary.findIndex(item => item.id === idToFind);
            if (indexToRemove !== -1) {
            myLibrary.splice(indexToRemove, 1)
            
            }
            addBookToLibrary(e);
            displayBooks();
            modal.close();
            bTitle.value = "";
            bAuthor.value = "";
            bPages.value = "";
            Dtitle.value = "";
            Dauthor.value = "";
            Dpages.value = "";
        })
        const deletBtn = document.createElement("button");
        btns.append(deletBtn);
        deletBtn.textContent = "Delet";
        deletBtn.classList.add("deletBtnn");
        deletBtn.setAttribute("data-id", book.id);
    });
}

myBooks.addEventListener("click", (e) => {
    if (e.target.classList.contains("deletBtnn")) {
        const idToFind = e.target.dataset.id;
        const indexToRemove = myLibrary.findIndex(item => item.id === idToFind);

        if (indexToRemove !== -1) {
            myLibrary.splice(indexToRemove, 1)
            displayBooks()
        }
}});



const addBooks = document.querySelector(".add");
addBooks.addEventListener("click", (e) => {
    if (bTitle.value !== "" && bAuthor.value !== "" && bPages.value !== "") {

        addBookToLibrary(e); 
        displayBooks();
        bTitle.value = "";
        bAuthor.value = "";
        bPages.value = "";

    }
});