function QuizAnswers() {
  const handleAnswer = (event) => {
    console.log(event.currentTarget.textContent);
  };

  return (
    <div>
      <button onClick={handleAnswer}>Paris</button>
      <button onClick={handleAnswer}>
        <strong>New</strong> York
      </button>
      <button onClick={handleAnswer}>Rome</button>
    </div>
  );
}

export default QuizAnswers;
