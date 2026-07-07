
const myLibrary = [];


class Book {
    constructor(title, author, pages, id, isRead) {
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.id = id;
        this.isRead = isRead;
    }

}
const myBooks = document.querySelector(".books");
const bTitle = document.querySelector("#title");
const bAuthor = document.querySelector("#author");
const bPages = document.querySelector("#number");
const checkbox = document.getElementById("checkbox")


function addBookToLibrary(e) {
  e.preventDefault();
  const title = bTitle.value;
  const author = bAuthor.value;
  const pages = bPages.value;
  const id = crypto.randomUUID();
  const isRead = checkbox.checked;

  const newBook = new Book(title, author, pages, id, isRead);
  myLibrary.push(newBook);


}

// modal
const modal = document.getElementById('modal');
const Dtitle = document.getElementById('Dtitle')
const Dauthor = document.getElementById('Dauthor')
const Dpages = document.getElementById('Dpages')
//close button
const closeBtn = document.getElementById('closeBtn')
 closeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    modal.close()
})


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
        status.textContent = book.isRead ? "Read" : "Not Read Yet";


        // btn container
        const btns = document.createElement("div");
        cardContainer.append(btns);
        btns.classList.add("btns");
        // Edit btn
        const editBtn = document.createElement("button");
        btns.append(editBtn);
        editBtn.textContent = "Edit";
        editBtn.classList.add("editBtn")
        editBtn.setAttribute("data-id", book.id)
    
        //delet 
        const deletBtn = document.createElement("button");
        btns.append(deletBtn);
        deletBtn.textContent = "Delet";
        deletBtn.classList.add("deletBtnn");
        deletBtn.setAttribute("data-id", book.id)
    });
}
 const updateBtn = document.getElementById('updateBtn')
updateBtn.classList.add("updateBtn")


myBooks.addEventListener("click", (e) => {
    if (e.target.classList.contains("deletBtnn")) {
        const idToFind = e.target.dataset.id;
        const indexToRemove = myLibrary.findIndex(item => item.id === idToFind);

        if (indexToRemove !== -1) {
            myLibrary.splice(indexToRemove, 1)
            displayBooks()
        }
    }
    if (e.target.classList.contains("editBtn")) {
        e.preventDefault();
        const idToFind = e.target.dataset.id;
        const indexToEdit = myLibrary.findIndex(item => item.id === idToFind);
        updateBtn.setAttribute("data-id", myLibrary[indexToEdit].id)
        Dtitle.value = myLibrary[indexToEdit].title;
        Dauthor.value = myLibrary[indexToEdit].author;
        Dpages.value = myLibrary[indexToEdit].pages;
        Dcheckbox.checked = myLibrary[indexToEdit].isRead;
        modal.showModal();
    }


});
modal.addEventListener("click", (e) => {
    if (e.target.classList.contains("updateBtn")) {
        e.preventDefault();
        const idToFind = e.target.dataset.id;
        const index = myLibrary.findIndex(item => item.id === idToFind);

        if (index !== -1) {
            const updatedBook = new Book(Dtitle.value, Dauthor.value, Dpages.value, idToFind, Dcheckbox.checked);
            myLibrary.splice(index, 1, updatedBook)
        }    
        displayBooks() 
        Dtitle.value = "";
        Dauthor.value = "";
        Dpages.value = "";
        modal.close();
            
        
    }

})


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