import React, { useState } from 'react';
import BookCard from '../components/BookCard';

const subjects = ['fiction', 'science', 'history', 'biography', 'fantasy', 'mystery'];

const Subjects = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchSubject = async (sub) => {
    setLoading(true);
    const res = await fetch(`https://openlibrary.org/subjects/${sub}.json?limit=12`);
    const data = await res.json();
    setBooks(data.works || []);
    setLoading(false);
  };

  return (
    <div className="container py-4 text-center">
      <h2 className="mb-4 text-primary fw-bold">Browse by Subject</h2>
      <div className="d-flex justify-content-center gap-2 mb-5 flex-wrap">
        {subjects.map(s => (
          <button key={s} className="btn btn-outline-primary text-capitalize" onClick={() => fetchSubject(s)}>
            {s}
          </button>
        ))}
      </div>
      <div className="row row-cols-1 row-cols-md-4 g-4 text-start">
        {loading ? <p>Loading Category...</p> : books.map((b, i) => <BookCard key={i} book={b} />)}
      </div>
    </div>
  );
};

export default Subjects;