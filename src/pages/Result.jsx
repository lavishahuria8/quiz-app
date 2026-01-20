import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

function Result({ counter }) {
  const [text, setText] = useState("");
  useEffect(() => {
    let index = 0;
    const str = "Wanna play again!";

    const intervalId = setInterval(() => {
      if (index < str.length) {
        setText((prev) => prev + str[index]);
        index++;
      } else {
        clearInterval(intervalId);
      }
    }, 150);

    return () => clearInterval(intervalId);
  }, []);
  return (
    <div className="pages" style={{ backgroundImage: "url('bg-10.jpg')" }}>
      <div className="result">
        <p>Bravo! You Scored</p>
        <h1>{counter} / 10</h1>
        <div className="play-again">
          <NavLink className="play-again-text" to={"/select"}>
            {text}
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default Result;
