import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addBook } from '../api/books';

const AddBookPage = () => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    description: '',
    genre: '',
    year: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const newBook = await addBook(formData);
      navigate(`/books/${newBook._id}`); // Redirect to the new book's details page
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add book.');
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-5 text-center">Add a New Book</h1>
      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
        {error && <p className="text-red-500 mb-4">{error}</p>}
        {/* Add form fields for title, author, description, genre, year */}
        {/* Example for Title */}
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="title">Title</label>
          <input
            type="text" name="title" id="title" required
            onChange={handleChange} value={formData.title}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
          />
        </div>
         {/* Add other fields similarly... author, description, genre, year */}
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="author">Author</label>
          <input
            type="text" name="author" id="author" required
            onChange={handleChange} value={formData.author}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="description">Description</label>
          <textarea
            name="description" id="description" rows="4" required
            onChange={handleChange} value={formData.description}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
          />
        </div>
         <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="genre">Genre</label>
          <input
            type="text" name="genre" id="genre" required
            onChange={handleChange} value={formData.genre}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-bold mb-2" htmlFor="year">Year Published</label>
          <input
            type="number" name="year" id="year" required
            onChange={handleChange} value={formData.year}
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
          />
        </div>

        <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          Add Book
        </button>
      </form>
    </div>
  );
};

export default AddBookPage;