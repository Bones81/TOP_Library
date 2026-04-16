// Main application file
document.addEventListener('DOMContentLoaded', () => {
  console.log('App initialized');
  const myLibrary = []
  // Your code here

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
    const newBook = new Book(title, author, pages, isRead);
    myLibrary.push(newBook);
    console.log('Book added to library:', newBook);
  }

  //function that loops through the array and displays each book on the page
  function displayBooks() {
    myLibrary.forEach(book => {
      // Your display logic here
      const bookElement = document.createElement('div');
      bookElement.innerHTML = `
        <h3>${book.title}</h3>
        <p>Author: ${book.author}</p>
        <p>Pages: ${book.pages}</p>
        <p>Status: ${book.isRead ? 'Read' : 'Not Read'}</p>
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


});