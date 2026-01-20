import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

function FrontPage() {
  const [text, setText] = useState("");
  useEffect(() => {
    let title = "Let's start the quiz";
    let i = 0;
    function fun() {
      if (i < title.length) {
        setText((prev) => prev + title[i++]);
      } else {
        clearInterval(intervalID)
      }
    }
    const intervalID = setInterval(fun, 150);

    return () => {
      clearInterval(intervalID);
    };
  }, []);

  return (
    <div className="pages" style={{ backgroundImage: "url('bg-6.jpg')" }}>
      <div className="title">
        <h1>Quizzler</h1>
        <div className="link">
          <NavLink className="text" to="/select">
            {text}
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default FrontPage;
