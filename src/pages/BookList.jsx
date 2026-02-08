import React, { useState, useEffect } from 'react';
import BookCard from '../components/BookCard';

const BookList = () => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [subject, setSubject] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  // Requirement: Show a list of books when the page loads
  useEffect(() => {
    // Initial fetch so the page isn't empty on first load
    initialFetch();
  }, []);

  const initialFetch = async () => {
    setLoading(true);
    // Fetching a default set of popular books to show on /books
    const res = await fetch(`https://openlibrary.org/search.json?q=latest&limit=10`);
    const data = await res.json();
    setBooks(data.docs || []);
    setLoading(false);
  };

  const handleSearch = async () => {
    if (!title && !author && !subject) return;
    setLoading(true);
    let url = `https://openlibrary.org/search.json?limit=10`;
    if (title) url += `&title=${encodeURIComponent(title)}`;
    if (author) url += `&author=${encodeURIComponent(author)}`;
    if (subject) url += `&subject=${encodeURIComponent(subject)}`;

    try {
      const res = await fetch(url);
      const data = await res.json();
      setBooks(data.docs || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setTitle(''); 
    setAuthor(''); 
    setSubject(''); 
    initialFetch(); // Reset to initial list
  };

  return (
    <div className="container py-4">
      {/* Search Section (Requirement 2) */}
      <div className="bg-white p-4 rounded-3 shadow-sm mb-4 border">
        <h5 className="mb-3 fw-bold text-secondary">Search Library</h5>
        <div className="row g-3">
          <div className="col-md-3">
            <input 
              className="form-control" 
              placeholder="Search by Title" 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
            />
          </div>
          <div className="col-md-3">
            <input 
              className="form-control" 
              placeholder="Search by Author" 
              value={author} 
              onChange={e => setAuthor(e.target.value)} 
            />
          </div>
          <div className="col-md-2">
            <select className="form-select" value={subject} onChange={e => setSubject(e.target.value)}>
              <option value="">Select Subject</option>
              <option value="fiction">Fiction</option>
              <option value="science">Science</option>
              <option value="history">History</option>
              <option value="fantasy">Fantasy</option>
            </select>
          </div>
          <div className="col-md-4 d-flex gap-2">
            <button className="btn btn-primary px-4 fw-bold" onClick={handleSearch}>
              <i className="fas fa-search me-2"></i>Search
            </button>
            <button className="btn btn-outline-secondary" onClick={clearSearch}>
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Book List Section (Requirement 1) */}
      <h4 className="mb-4 fw-bold">Books Results</h4>
      {loading ? (
        <div className="text-center py-5">
           <div className="spinner-border text-primary" role="status"></div>
           <p className="mt-2 text-muted">Loading books...</p>
        </div>
      ) : (
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-5 g-4">
          {books.length > 0 ? (
            books.map((b, i) => <BookCard key={b.key || i} book={b} />)
          ) : (
            <div className="col-12 text-center py-5">
              <p className="text-muted">No books found. Please adjust your search filters.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BookList;