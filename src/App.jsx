import { createBrowserRouter, RouterProvider } from "react-router-dom";
import QuizPage from "./pages/QuizPage";
import Result from "./pages/Result";
import { useState } from "react";
import FrontPage from "./pages/FrontPage";
import Selection from "./pages/Selection";
function App() {
  const [counter, setCounter] = useState(0);
  const [cat, setCat] = useState("");
  const [thoughness, setThoughness] = useState("");
  const router = createBrowserRouter([
    {
      path: "/",
      element: <FrontPage />,
    },
    {
      path: "/select",
      element: (
        <Selection
          setThoughness={setThoughness}
          setCat={setCat}
          setCounter={setCounter}
        />
      ),
    },
    {
      path: "/quiz",
      element: (
        <QuizPage cat={cat} thoughness={thoughness} setCounter={setCounter} />
      ),
    },
    {
      path: "/result",
      element: <Result counter={counter} />,
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
