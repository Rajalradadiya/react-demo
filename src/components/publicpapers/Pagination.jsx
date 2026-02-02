import React from "react";

export default function Pagination({ currentPage, totalPages }) {
  const pages = [];
  for(let i = 1; i <= totalPages; i++) pages.push(i);

  return (
    <div className="pagination">
      <button className="page-btn" disabled={currentPage === 1}>
        Prev
      </button>
      {pages.map((num) => (
        <button
          key={num}
          className={`page-btn ${num === currentPage ? "active" : ""}`}
        >
          {num}
        </button>
      ))}
      <button className="page-btn" disabled={currentPage === totalPages}>
        Next
      </button>
    </div>
  );
}
