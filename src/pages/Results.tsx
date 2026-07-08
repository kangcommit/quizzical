import { useLocation, useNavigate } from "react-router";
import { Button } from "../components/Button";
import { QuizQuestion } from "../components/QuizQuestion";
import type { QuizQuestionData } from "../types/quiz";

export default function Results() {
	const navigate = useNavigate();
	const location = useLocation();

	const { questions, answers, score } = location.state;

	function handlePlayAgain() {
		navigate("/");
	}

	return (
		<main className="mx-19 mt-10 mb-6 flex flex-col">
			{questions.map((question: QuizQuestionData) => (
				<QuizQuestion
					key={question.id}
					question={question}
					selected={answers[question.id]}
					showResult
				/>
			))}

			<div className="flex flex-row items-center justify-center gap-6">
				<p className="font-bold text-primary text-xs">
					You scored {score}/{questions.length} correct answers
				</p>

				<Button size="sm" onClick={handlePlayAgain}>
					Play Again
				</Button>
			</div>
		</main>
	);
}
