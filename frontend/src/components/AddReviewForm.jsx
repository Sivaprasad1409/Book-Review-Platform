import { useState } from 'react';
import { addReviewForBook } from '../api/books';

const AddReviewForm = ({ bookId, onReviewAdded }) => {
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await addReviewForBook(bookId, { rating, reviewText });
      setRating(5);
      setReviewText('');
      onReviewAdded(); // Tell the parent component to refresh the reviews
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add review.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-6 mt-8">
      <h3 className="text-2xl font-bold mb-4">Add Your Review</h3>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="mb-4">
        <label htmlFor="rating" className="block text-gray-700 font-bold mb-2">Rating</label>
        <select
          id="rating"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          className="shadow border rounded w-full py-2 px-3 text-gray-700"
        >
          <option value="5">5 - Excellent</option>
          <option value="4">4 - Very Good</option>
          <option value="3">3 - Good</option>
          <option value="2">2 - Fair</option>
          <option value="1">1 - Poor</option>
        </select>
      </div>
      <div className="mb-4">
        <label htmlFor="reviewText" className="block text-gray-700 font-bold mb-2">Review</label>
        <textarea
          id="reviewText"
          rows="4"
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
          required
        ></textarea>
      </div>
      <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Submit Review
      </button>
    </form>
  );
};

export default AddReviewForm;