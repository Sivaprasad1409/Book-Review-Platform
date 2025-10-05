// ... imports
const Header = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="bg-gray-800 text-white p-4">
      <nav className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">BookReview</Link>
        <div>
          {user ? (
            <div className="flex items-center">
              <Link to="/add-book" className="bg-green-500 hover:bg-green-700 px-3 py-1 rounded mr-4">
                Add Book
              </Link>
              <button onClick={logout} className="bg-red-500 hover:bg-red-700 px-3 py-1 rounded">
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="mr-4">Login</Link>
              <Link to="/signup">Sign Up</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};
export default Header;