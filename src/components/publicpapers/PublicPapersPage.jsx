import React, { useState } from "react";
import Sidebar from "./sidemenu";
import PaperCard from "./PaperCard";
import Pagination from "./Pagination";

import "./PublicPapersPage.css";

const subjects = [
    "All", "Science", "Mathematics", "Geography", "English",
    "Hindi", "Social Science", "Information Technology", "Economics"
];

const difficultyLevels = ["All", "Beginner", "Intermediate", "Advanced"];

const ratings = ["4 ★ & above", "Most Popular"];

const papersData = [
    {
        id: 1,
        title: "Mathematics Fundamental Test",
        tags: ["Advanced", "Algebra", "Geometry", "Trigonometry"],
        rating: 4.5,
        questions: 35,
        time: 60,
        attempts: 117,
        date: "29 Oct 2025",
        views: 159,
        author: "Mrunal Sir",
        price: 200,
        featured: true,
    },
    {
        id: 2,
        title: "Mathematics Fundamental Test",
        tags: ["Beginner", "Algebra", "Geometry", "Trigonometry"],
        rating: 4.5,
        questions: 35,
        time: 60,
        attempts: 117,
        date: "29 Oct 2025",
        views: 159,
        author: "Prateik Sir",
        price: 99,
        featured: false,
    },
    {
        id: 3,
        title: "Mathematics Fundamental Test",
        tags: ["Intermediate", "Algebra", "Geometry", "Trigonometry"],
        rating: 4.5,
        questions: 35,
        time: 60,
        attempts: 117,
        date: "29 Oct 2025",
        views: 159,
        author: "Sudarshan Sir",
        price: 120,
        featured: false,
    },
    {
        id: 4,
        title: "Mathematics Fundamental Test",
        tags: ["Advanced", "Algebra", "Geometry", "Trigonometry"],
        rating: 4,
        questions: 35,
        time: 60,
        attempts: 117,
        date: "29 Oct 2025",
        views: 159,
        author: "Rajveer Sir",
        price: 140,
        featured: true,
    },
];

export default function PublicPapersPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState("Most Recent");

    return (
        <div className="public-papers-container">
            <div className="public-papers">
                <h2>Public Papers (99)</h2>
                <p className="description">
                    Discover and access quality papers created by expert teachers
                </p>
            </div>
            <div className="public-papers-content">
                <Sidebar
                    subjects={subjects}
                    difficultyLevels={difficultyLevels}
                    ratings={ratings}
                />

                <main className="main-content">


                    <div className="paper-toolbar">
                        {/* Search */}
                        <div className="paper-search">
                            <span className="paper-search-icon">
                                <img src="search-bar.svg" alt="search" />
                            </span>

                            <input
                                type="text"
                                placeholder="Search Paper by Subject or Teacher Name"
                            />
                        </div>

                        {/* Sort */}
                        <div className="paper-sort">
                            <span className="paper-sort-text">
                                <img src="menu-icon.svg" alt="menu" />
                                Sort By
                            </span>

                            <div className="paper-sort-select">
                                <select>
                                    <option>Most Recent</option>
                                    <option>Oldest</option>
                                    <option>Most Popular</option>
                                </select>

                                <span className="paper-sort-arrow">
                                    <img src="drop-down.svg" alt="dropdown" />
                                </span>
                            </div>
                        </div>
                    </div>


                    <div className="papers-list">
                        {papersData.map((paper) => (
                            <PaperCard key={paper.id} paper={paper} />
                        ))}
                    </div>

                    <Pagination currentPage={1} totalPages={7} />
                </main>
            </div>
        </div>
    );
}
