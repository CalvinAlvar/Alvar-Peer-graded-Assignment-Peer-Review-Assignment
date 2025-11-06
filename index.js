const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const app = express();
app.use(bodyParser.json());

const PORT = 3000;

/* ------------------ Utility Functions ------------------ */
const readBooks = async () => {
  try {
    const data = await fs.readFile('./books.json', 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
};

const writeBooks = async (books) => fs.writeFile('./books.json', JSON.stringify(books, null, 2));

const readUsers = async () => {
  try {
    const data = await fs.readFile('./users.json', 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
};

const writeUsers = async (users) => fs.writeFile('./users.json', JSON.stringify(users, null, 2));

/* ------------------ Task 1: Get all books ------------------ */
app.get('/books', async (req, res) => {
  const books = await readBooks();
  console.log("Task 1 - Get All Books ->", books);
  res.json(books);
});

/* ------------------ Task 2: Get book by ISBN ------------------ */
app.get('/books/isbn/:isbn', async (req, res) => {
  const books = await readBooks();
  const book = books.find(b => b.isbn === req.params.isbn);
  console.log(`Task 2 - Get Book by ISBN (${req.params.isbn}) ->`, book || "Not Found");
  res.json(book || { message: "Book not found" });
});

/* ------------------ Task 3: Get books by author ------------------ */
app.get('/books/author/:author', async (req, res) => {
  const books = await readBooks();
  const filtered = books.filter(b => b.author.toLowerCase() === req.params.author.toLowerCase());
  console.log(`Task 3 - Get Books by Author (${req.params.author}) ->`, filtered);
  res.json(filtered);
});

/* ------------------ Task 4: Get books by title ------------------ */
app.get('/books/title/:title', async (req, res) => {
  const books = await readBooks();
  const filtered = books.filter(b => b.title.toLowerCase().includes(req.params.title.toLowerCase()));
  console.log(`Task 4 - Get Books by Title (${req.params.title}) ->`, filtered);
  res.json(filtered);
});

/* ------------------ Task 5: Get book reviews ------------------ */
app.get('/books/:isbn/reviews', async (req, res) => {
  const books = await readBooks();
  const book = books.find(b => b.isbn === req.params.isbn);
  console.log(`Task 5 - Get Book Reviews for ISBN (${req.params.isbn}) ->`, book ? book.reviews : "Not Found");
  res.json(book ? book.reviews : { message: "Book not found" });
});

/* ------------------ Task 6: Register new user ------------------ */
app.post('/register', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: "Username & password required" });

  const users = await readUsers();
  if (users.find(u => u.username === username)) {
    console.log("Task 6 - Register New User Failed (User Exists) ->", username);
    return res.status(400).json({ message: "User exists" });
  }

  users.push({ username, password });
  await writeUsers(users);
  console.log("Task 6 - User Registered Successfully ->", username);
  res.json({ message: "User registered successfully" });
});

/* ------------------ Task 7: Login user ------------------ */
app.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const users = await readUsers();
  const user = users.find(u => u.username === username && u.password === password);

  if (!user) {
    console.log("Task 7 - Login Failed for User ->", username);
    return res.status(401).json({ message: "Invalid credentials" });
  }

  console.log("Task 7 - Login Successful for User ->", username);
  res.json({ message: "Login successful" });
});

/* ------------------ Task 8: Add/Modify review ------------------ */
app.post('/books/:isbn/review', async (req, res) => {
  const { username, review } = req.body;
  if (!username || !review) return res.status(400).json({ message: "Username and review required" });

  const books = await readBooks();
  const book = books.find(b => b.isbn === req.params.isbn);
  if (!book) return res.status(404).json({ message: "Book not found" });

  if (!book.reviews) book.reviews = {};
  book.reviews[username] = review;

  await writeBooks(books);
  console.log(`Task 8 - Review Added/Modified for ISBN (${req.params.isbn}) by User (${username}) ->`, review);
  res.json({ message: "Review added/modified" });
});

/* ------------------ Task 9: Delete review ------------------ */
app.delete('/books/:isbn/review/:username', async (req, res) => {
  const books = await readBooks();
  const book = books.find(b => b.isbn === req.params.isbn);

  if (!book || !book.reviews || !book.reviews[req.params.username]) {
    console.log(`Task 9 - Delete Review Failed (Not Found) for ISBN (${req.params.isbn}) User (${req.params.username})`);
    return res.status(404).json({ message: "Review not found" });
  }

  delete book.reviews[req.params.username];
  await writeBooks(books);
  console.log(`Task 9 - Review Deleted for ISBN (${req.params.isbn}) by User (${req.params.username})`);
  res.json({ message: "Review deleted" });
});

/* ------------------ Start Server ------------------ */
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
