import { Link } from 'react-router-dom';

const BookItem = ({ book }) => {
  return (
    <Link to={`/books/${book._id}`}>
      <div className="bg-white rounded-lg shadow-md p-6 hover:bg-gray-100 transition">
        <h2 className="text-xl font-bold text-gray-800">{book.title}</h2>
        <p className="text-gray-600">by {book.author}</p>
      </div>
    </Link>
  );
};

export default BookItem;