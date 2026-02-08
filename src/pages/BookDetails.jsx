import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);

  useEffect(() => {
    fetch(`https://openlibrary.org/works/${id}.json`)
      .then(res => res.json())
      .then(setBook);
  }, [id]);

  if (!book) return <div className="text-center mt-5">Loading Details...</div>;

  return (
    <div className="container py-5">
      <button className="btn btn-dark mb-4" onClick={() => navigate(-1)}>← Back to Results</button>
      <div className="row">
        <div className="col-md-4">
          <img src={book.covers ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg` : 'https://via.placeholder.com/400x600'} className="img-fluid rounded shadow" />
        </div>
        <div className="col-md-8">
          <h1 className="fw-bold">{book.title}</h1>
          <p><strong>First Published:</strong> {book.first_publish_date || 'N/A'}</p>
          <p><strong>Pages:</strong> {book.number_of_pages || 'N/A'}</p>
          <p><strong>Subjects:</strong> {book.subjects?.slice(0, 5).join(', ')}</p>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;