import React from 'react';
import { useNavigate } from 'react-router-dom';

const BookCard = ({ book }) => {
  const navigate = useNavigate();
  // The API returns "/works/OL123W", we need just "OL123W"
  const workId = book.key ? book.key.split('/').pop() : '';
  const coverId = book.cover_i || book.cover_id;

  return (
    <div className="col">
      <div className="card h-100 shadow-sm transition-hover">
        <img 
          src={coverId ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg` : 'https://via.placeholder.com/150x200?text=No+Cover'} 
          className="card-img-top" 
          alt={book.title}
          style={{ height: '200px', objectFit: 'contain', marginTop: '10px' }}
        />
        <div className="card-body d-flex flex-column">
          <h6 className="fw-bold">{book.title}</h6>
          <p className="small text-muted mb-1">By: {book.author_name?.join(', ') || 'Unknown'}</p>
          <p className="small text-muted">Published: {book.first_publish_year || 'N/A'}</p>
          <button 
            className="btn btn-primary btn-sm mt-auto"
            onClick={() => navigate(`/book/${workId}`)}
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;