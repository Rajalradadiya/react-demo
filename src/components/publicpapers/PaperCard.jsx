import React from "react";
import "./papercard.css";

const tagColors = {
  Advanced: "#FFE6E6",
  Beginner: "#dcfddb",
  Intermediate: "#f8bb838f",
  Algebra: "#F2F4F7",
  Geometry: "#F2F4F7",
  Trigonometry: "#F2F4F7",
};

export default function PaperCard({ paper }) {
  return (
    <div className="paper-card">
      <div className="top-row">
        <h3 className="title">{paper.title}</h3>

        <div className="top-right">
          {paper.featured && <span className="featured">FEATURED</span>}
          <span className="price">₹ {paper.price}</span>
        </div>
      </div>

      <div className="tags-row">
        {paper.tags.map((tag) => (
          <span
            key={tag}
            className={`tag 
                  ${tag === "Advanced" ? "tag-advanced" : ""}
                  ${tag === "Beginner" ? "tag-beginner" : ""}
                  ${tag === "Intermediate" ? "tag-intermediate" : ""}
                `}
            style={{
              background: tagColors[tag] || "#eee",
            }}
          >
            {tag}
          </span>
        ))}

      </div>

      <div className="info-row">
        <span><img src="star.svg" alt="" /> {paper.rating}</span>
        <span><img src="question-mark.svg" alt="" /> {paper.questions} Questions</span>
        <span><img src="time.svg" alt="" /> {paper.time} mins</span>
        <span><img src="users.svg" alt="" /> {paper.attempts} Attempts</span>
        <span><img src="date.svg" alt="" /> {paper.date}</span>
        <span><img src="view.svg" alt="" /> {paper.views}</span>
      </div>

      <hr />

      <div className="footer">
        <div className="author">
          <img src={paper.avatar} alt="" />
          <span>{paper.author}</span>
        </div>

        <div className="actions">
          <button className="preview">Preview</button>
          <button className="purchase">Purchase</button>
        </div>
      </div>
    </div>
  );
}
