import { useNavigate } from "react-router";
import { Button } from "../components/Button";
import { ErrorState } from "../components/ErrorState";
import { Loading } from "../components/Loading";
import { QuizQuestion } from "../components/QuizQuestion";
import { useQuiz } from "../hooks/useQuiz";

export default function Quiz() {
	const navigate = useNavigate();

	const { questions, answers, loading, error, score, selectAnswer } = useQuiz();

	if (loading) {
		return <Loading />;
	}

	if (error)
		return (
			<ErrorState message={error} onRetry={() => window.location.reload()} />
		);

	const isComplete = Object.keys(answers).length === questions.length;

	const answered = Object.keys(answers).length;

	function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
		e.preventDefault();

		navigate("/results", {
			state: {
				score,
				answers,
				questions,
			},
		});
	}

	return (
		<form onSubmit={handleSubmit} className="mx-19 mt-10 mb-6 flex flex-col">
			{questions.map((question) => (
				<QuizQuestion
					key={question.id}
					question={question}
					selected={answers[question.id]}
					onSelect={(answer) => selectAnswer(question.id, answer)}
				/>
			))}

			<p className="mb-5 text-center text-primary-light text-sm">
				Answered {answered} of {questions.length} questions
			</p>

			<Button
				type="submit"
				size="sm"
				disabled={!isComplete}
				className="self-center"
			>
				Check Answers
			</Button>
		</form>
	);
}
