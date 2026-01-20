function Option({ option, selectedOption, onSelect }) {
  return (
    <div className="option">
      <input
        type="radio"
        name="option"
        checked={selectedOption === option}
        onChange={() => onSelect(option)}
      />
      <p>{option}</p>
    </div>
  );
}

export default Option;
