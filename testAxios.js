const axios = require('axios');

/*Task 10: Get all books (Async/Await)*/
const getAllBooks = async () => {
  try {
    const response = await axios.get('http://localhost:3000/books');
    console.log('Task 10 - All Books:', response.data);
  } catch (err) {
    console.error('Task 10 Error:', err.response?.data || err.message);
  }
};

/*Task 11: Search by ISBN (Promises)*/
const getBookByISBN = (isbn) => {
  axios.get(`http://localhost:3000/books/isbn/${isbn}`)
    .then(response => console.log('Task 11 - Book by ISBN:', response.data))
    .catch(err => console.error('Task 11 Error:', err.response?.data || err.message));
};

/*Task 12: Search by Author (Async/Await)*/
const getBooksByAuthor = async (author) => {
  try {
    const response = await axios.get(`http://localhost:3000/books/author/${author}`);
    console.log('Task 12 - Books by Author:', response.data);
  } catch (err) {
    console.error('Task 12 Error:', err.response?.data || err.message);
  }
};

/*Task 13: Search by Title (Promises)*/
const getBooksByTitle = (title) => {
  axios.get(`http://localhost:3000/books/title/${title}`)
    .then(response => console.log('Task 13 - Books by Title:', response.data))
    .catch(err => console.error('Task 13 Error:', err.response?.data || err.message));
};

/*Run All Methods*/
const runTasks = async () => {
  await getAllBooks();                  // Task 10
  getBookByISBN('9780545010221');       // Task 11
  await getBooksByAuthor('J.K. Rowling'); // Task 12
  getBooksByTitle('Harry Potter');       // Task 13
};

runTasks();
