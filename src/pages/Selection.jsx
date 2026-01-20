import { useState } from "react";
import { NavLink } from "react-router-dom";

function Selection({ setThoughness, setCat }) {
  const [category, setCategory] = useState("");
  const [difficulty, setDifficulty] = useState("");

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setCategory(value);
    setCat(value);
  };

  const handleDifficultyChange = (e) => {
    const value = e.target.value;
    setDifficulty(value);
    setThoughness(value);
  };

  return (
    <div className="pages" style={{ backgroundImage: "url('bg-7.jpg')" }}>
      <div>
        <h3>Before starting the Quiz select difficulty and category</h3>

        <div className="select-div">
          <select onChange={handleCategoryChange}>
            <option value="">Select Category</option>
            <option value="science">Science</option>
            <option value="history">History</option>
            <option value="general_knowledge">General Knowledge</option>
            <option value="film_and_tv">Movies</option>
          </select>

          <select onChange={handleDifficultyChange}>
            <option value="">Select Difficulty</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        <div className="btn-div">
          <NavLink
            className={`start-btn ${
              !category || !difficulty ? "disabled" : ""
            }`}
            to={category && difficulty ? "/quiz" : "#"}
          >
            Start Quiz
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default Selection;
