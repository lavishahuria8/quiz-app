import { useEffect, useState } from "react";
import Option from "../components/option";
import he from "he";
import NextButton from "../components/NextButton";
import Submit from "../components/Submit";
import { useNavigate } from "react-router-dom";

function QuizPage({ cat, thoughness, setCounter }) {
  const [questions, setQuestions] = useState([]);
  const [options, setOptions] = useState([]);
  const [i, setI] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!cat || !thoughness) return;

    const fetchData = async () => {
      try {
        let response = await fetch(
          `https://the-trivia-api.com/v2/questions?limit=10&categories=${encodeURIComponent(
            cat
          )}&difficulties=${thoughness}`
        );

        let data = await response.json();

        if (data.length === 0) {
          response = await fetch(
            `https://the-trivia-api.com/v2/questions?limit=10&categories=${encodeURIComponent(
              cat
            )}`
          );
          data = await response.json();
        }

        setQuestions(data);
        setI(0);
        setSelectedOption(null);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, [cat, thoughness, setCounter]);

  const currentQuestion = questions[i];

  useEffect(() => {
    if (!currentQuestion) return;

    const shuffled = [
      ...currentQuestion.incorrectAnswers,
      currentQuestion.correctAnswer,
    ].sort(() => Math.random() - 0.5);

    setOptions(shuffled);
  }, [i, currentQuestion]);

  if (!currentQuestion) {
    return <h3>Question is Loading...</h3>;
  }

  const handleSelect = (option) => {
    setSelectedOption(option);
  };

  const handleNext = () => {
    if (
      selectedOption &&
      selectedOption === he.decode(currentQuestion.correctAnswer)
    ) {
      setCounter((prev) => prev + 1);
    }
    if (i < questions.length - 1) {
      setI((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleSubmit = () => {
    if (
      selectedOption &&
      selectedOption === he.decode(currentQuestion.correctAnswer)
    ) {
      setCounter((prev) => prev + 1);
    }
    navigate("/result");
  };

  return (
    <div className="pages" style={{ backgroundImage: "url('bg-1.jpg')" }}>
      <div>
        <div className="question-div">
          <h4 className="question-no">Question {i + 1}/10</h4>
          <h3 className="question">
            {he.decode(currentQuestion.question.text)}
          </h3>
        </div>
        <div className="options">
          <div>
            {options.map((opt) => (
              <Option
                key={opt}
                option={he.decode(opt)}
                selectedOption={selectedOption}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </div>
        <div className="btn-div">
          {i < questions.length - 1 ? (
            <NextButton onNext={handleNext} />
          ) : (
            <Submit onSubmit={handleSubmit} />
          )}
        </div>
      </div>
    </div>
  );
}

export default QuizPage;
