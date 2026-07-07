import { useNavigate } from "react-router";

export default function Quiz() {
	const navigate = useNavigate();

	const handleCheckAnswers = () => {
		// Save answers if needed
		navigate("/results");
	};

	return (
		<main>
			<h1>Quiz</h1>

			{/* Questions go here */}

			<button type="button" onClick={handleCheckAnswers}>
				Check Answers
			</button>
		</main>
	);
}
