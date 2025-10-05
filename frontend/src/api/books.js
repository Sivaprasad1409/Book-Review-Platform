import axios from 'axios';

const API_URL = 'http://localhost:5555/api/books';

export const fetchBooks = async (page = 1) => {
  const response = await axios.get(`${API_URL}?page=${page}`);
  return response.data;
};


export const fetchBookById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};


export const fetchReviewsForBook = async (bookId) => {
  const response = await axios.get(`${API_URL}/${bookId}/reviews`);
  return response.data;
};

export const addReviewForBook = async (bookId, reviewData) => {
  const token = localStorage.getItem('token');
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.post(`${API_URL}/${bookId}/reviews`, reviewData, config);
  return response.data;
};

export const addBook = async (bookData) => {
  const token = localStorage.getItem('token');
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.post(API_URL, bookData, config);
  return response.data;
};