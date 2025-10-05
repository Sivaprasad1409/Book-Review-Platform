import { useState, useEffect } from 'react';
import { fetchBooks } from '../api/books';
import BookItem from '../components/BookItem';
import Pagination from '../components/Pagination';

const HomePage = () => {
  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getBooks = async () => {
      setLoading(true);
      try {
        const data = await fetchBooks(page);
        setBooks(data.books);
        setPages(data.pages);
      } catch (error) {
        console.error('Failed to fetch books:', error);
      }
      setLoading(false);
    };
    getBooks();
  }, [page]); // Re-run this effect when the page number changes

  if (loading) {
    return <p>Loading books...</p>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Latest Books</h1>
      {books.length === 0 ? (
        <p>No books found. Why not add one?</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map((book) => (
            <BookItem key={book._id} book={book} />
          ))}
        </div>
      )}
      <Pagination page={page} pages={pages} setPage={setPage} />
    </div>
  );
};

export default HomePage;