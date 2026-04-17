// Main application file
document.addEventListener('DOMContentLoaded', () => {
  console.log('App initialized');
  // Array to store book objects
  const myLibrary = []

  // Book constructor
  function Book(title, author, pages, isRead) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = isRead;
    this.id = crypto.randomUUID();
  }

  // function that takes arguments and stores the new book object into an array
  // those books also get a unique id (crypto,randomUUID())
  function addBookToLibrary(title, author, pages, isRead) {
    if (!title || !author || !pages) {
      alert('All fields are required to add a book.');
      console.error('All fields are required to add a book.');
      return;
    }
    const newBook = new Book(title, author, pages, isRead);
    myLibrary.push(newBook);
    console.log('Book added to library:', newBook);
  }

  //function that loops through the array and displays each book on the page
  function displayBooks() {
    const bookList = document.getElementById('book-list');
    bookList.innerHTML = ''; // Clear existing content
    myLibrary.forEach(book => {
      // Your display logic here
      const bookElement = document.createElement('div');
      bookElement.innerHTML = `
      <div class="book-card">
          <h3>${book.title}</h3>
          <p>Author: ${book.author}</p>
          <p>Pages: ${book.pages}</p>
          <p>Status: ${book.isRead ? 'Read' : 'Not Read'}</p> 
          <button class="delete-btn" data-id="${book.id}">Delete</button>
      </div>  
      `;
      document.getElementById('book-list').appendChild(bookElement);
    });
  }

  addBookToLibrary('The Great Gatsby', 'F. Scott Fitzgerald', 180, true);
  addBookToLibrary('To Kill a Mockingbird', 'Harper Lee', 281, true);
  addBookToLibrary('1984', 'George Orwell', 328, true);
  addBookToLibrary('The Catcher in the Rye', 'J.D. Salinger', 277, true);
  addBookToLibrary('Harry Potter and the Sorcerer\'s Stone', 'J.K. Rowling', 309, false);

  displayBooks();

  const dialogEl = document.querySelector('dialog');
  const addBookBtn = document.getElementById('add-book-btn');
  const confirmBtn = document.getElementById('confirm-btn');
  const cancelBtn = document.getElementById('cancel-btn');

  // Event listeners for the modal buttons
  addBookBtn.addEventListener('click', () => { 
    dialogEl.showModal();    
  })

  // This event listener will grab the values from the form and add the book to the library, then close the modal
  confirmBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const pages = document.getElementById('pages').value;
    const isRead = document.getElementById('isRead').checked;
    addBookToLibrary(title, author, pages, isRead);
    dialogEl.close();
    displayBooks();
  });

  cancelBtn.addEventListener('click', () => {
    dialogEl.close();
  });

  // Delete book functionality
  document.querySelectorAll('.delete-btn').forEach(button => {
    button.addEventListener('click', (e) => {
      const bookId = e.target.getAttribute('data-id');
      const bookIndex = myLibrary.findIndex(book => book.id === bookId);
      if (bookIndex !== -1) {
        myLibrary.splice(bookIndex, 1);
        displayBooks();
      }
    });
  });
});