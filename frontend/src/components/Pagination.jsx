const Pagination = ({ page, pages, setPage }) => {
  if (pages <= 1) return null;

  return (
    <div className="mt-8 flex justify-center">
      {[...Array(pages).keys()].map((p) => (
        <button
          key={p + 1}
          onClick={() => setPage(p + 1)}
          className={`mx-1 px-3 py-1 rounded ${
            page === p + 1 ? 'bg-blue-500 text-white' : 'bg-gray-200'
          }`}
        >
          {p + 1}
        </button>
      ))}
    </div>
  );
};

export default Pagination;