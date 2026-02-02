import React, { useState } from "react";
import "./sidemenu.css";

export default function SideMenu() {
  const [subject, setSubject] = useState("All");
  const [level, setLevel] = useState("Intermediate");
  const [rating, setRating] = useState("");

  return (
    <aside className="side-menu">
      <div className="filter-sec-main">
        <div className="filter-section">
          <h4>Subjects</h4>
          {[
            "All",
            "Science",
            "Mathematics",
            "Geography",
            "English",
            "Hindi",
            "Social Science",
            "Information Technology",
            "Economics",
          ].map((item) => (
            <label key={item} className="radio-item">
              <input
                type="radio"
                name="subject"
                checked={subject === item}
                onChange={() => setSubject(item)}
              />
              <span className="custom-radio"></span>
              {item}
            </label>
          ))}
        </div>

        <div className="filter-section">
          <h4>Difficulty Level</h4>
          {["All", "Beginner", "Intermediate", "Advanced"].map((item) => (
            <label key={item} className="radio-item">
              <input
                type="radio"
                name="level"
                checked={level === item}
                onChange={() => setLevel(item)}
              />
              <span className="custom-radio"></span>
              {item}
            </label>
          ))}
        </div>

        <div className="filter-section">
          <h4>Rating</h4>

          <label className="radio-item">
            <input
              type="radio"
              name="rating"
              checked={rating === "4"}
              onChange={() => setRating("4")}
            />
            <span className="custom-radio"></span>
            <p>4 <img src="rating.svg" alt="star" /> & above</p>
          </label>

          <label className="radio-item">
            <input
              type="radio"
              name="rating"
              checked={rating === "popular"}
              onChange={() => setRating("popular")}
            />
            <span className="custom-radio"></span>
            Most Popular
          </label>
        </div>
      </div>
      <button className="action-btn green">
        VIEW PURCHASED PAPERS
        <span>›</span>
      </button>

      <button className="action-btn orange">
        VIEW MARKED QUESTIONS
        <span>›</span>
      </button>
    </aside>
  );
}
