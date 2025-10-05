import { useState, useEffect, useContext } from 'react'; // 1. Add useContext
import { useParams } from 'react-router-dom';
import { fetchBookById, fetchReviewsForBook } from '../api/books';
import { AuthContext } from '../context/AuthContext'; // 2. Import AuthContext
import AddReviewForm from '../components/AddReviewForm'; // 3. Import the form component

const BookDetailsPage = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext); // 4. Get the current user from context

  // Function to fetch reviews, which we'll call on load and after adding a new review
  const getReviews = async () => {
    try {
      const reviewsData = await fetchReviewsForBook(id);
      setReviews(reviewsData);
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
    }
  };

  useEffect(() => {
    const getBookDetails = async () => {
      setLoading(true);
      try {
        const bookData = await fetchBookById(id);
        setBook(bookData);
        await getReviews(); // Fetch initial reviews
      } catch (error) {
        console.error('Failed to fetch book details:', error);
      }
      setLoading(false);
    };
    getBookDetails();
  }, [id]);

  // 5. This function will be passed to the form, so it can tell this page to refresh the reviews
  const handleReviewAdded = () => {
    getReviews();
  };

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length).toFixed(1)
    : 'No ratings yet';

  if (loading) return <p>Loading...</p>;
  if (!book) return <p>Book not found.</p>;

  return (
    <div className="container mx-auto">
      <div className="bg-white shadow-md rounded-lg p-8 mb-8">
        <h1 className="text-4xl font-bold mb-2">{book.title}</h1>
        <p className="text-xl text-gray-600 mb-4">by {book.author} ({book.year})</p>
        <p className="text-gray-800 mb-4">{book.description}</p>
        <p className="text-sm text-gray-500">Genre: {book.genre}</p>
      </div>

      <div className="mt-8">
        <h2 className="text-3xl font-bold mb-4">Reviews ({averageRating} ★)</h2>

        {/* 6. Conditionally render the form only if a user is logged in */}
        {user && <AddReviewForm bookId={id} onReviewAdded={handleReviewAdded} />}

        {reviews.length === 0 ? (
          <p className="mt-4">No reviews yet. Be the first to add one!</p>
        ) : (
          <div className="space-y-4 mt-6">
            {reviews.map((review) => (
              <div key={review._id} className="bg-white p-4 rounded-lg shadow">
                <p className="font-bold">{[...Array(review.rating)].map((_, i) => '★').join('')}</p>
                <p className="text-gray-700">{review.reviewText}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookDetailsPage;