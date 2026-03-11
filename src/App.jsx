import { useState, useEffect } from 'react';
import axios from 'axios';
import BookList from './components/BookList';
import BookCreate from './components/BookCreate';
import './App.css';

const API_URL = 'http://localhost:3001/books';

function App() {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    const response = await axios.get(API_URL);
    setBooks(response.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const createBook = async (title) => {
    const response = await axios.post(API_URL, { title });
    setBooks([...books, response.data]);
  };

  const deleteBook = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    setBooks(books.filter((book) => book.id !== id));
  };

  const editBook = async (id, newTitle) => {
    const response = await axios.put(`${API_URL}/${id}`, { title: newTitle });
    setBooks(
      books.map((book) => {
        if (book.id === id) {
          return { ...book, ...response.data };
        }
        return book;
      })
    );
  };

  return (
    <div className="app">
      <h1>Reading List</h1>
      <BookList books={books} onDelete={deleteBook} onEdit={editBook} />
      <BookCreate onCreate={createBook} />
    </div>
  );
}

export default App;
