import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import BookDetailsPage from './pages/BookDetailsPage';
import AddBookPage from './pages/AddBookPage'; // 1. Import the new page
import ProtectedRoute from './components/ProtectedRoute'; // 2. Import the protected route component

function App() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-4">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/books/:id" element={<BookDetailsPage />} />
          
          {/* 3. Add the protected route structure */}
          {/* This acts as a gatekeeper for any routes nested inside it */}
          <Route element={<ProtectedRoute />}>
            <Route path="/add-book" element={<AddBookPage />} />
            {/* You can add more protected routes here later */}
          </Route>
        </Routes>
      </main>
    </>
  );
}

export default App;