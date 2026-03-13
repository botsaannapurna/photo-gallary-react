const SearchBar = ({ search, setSearch }) => {
  return (
    <div className="flex justify-center mb-10">

      <input
        type="text"
        placeholder="🔍 Search by author..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-xl px-4 py-3 rounded-lg
                   bg-gray-800 border border-gray-600
                   focus:border-blue-400 focus:ring-2 focus:ring-blue-400
                   outline-none transition"
      />

    </div>
  );
};

export default SearchBar;