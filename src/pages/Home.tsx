import { useNavigate } from "react-router";

export default function Home() {
	const navigate = useNavigate();

	function handleStartQuiz() {
		navigate("/quiz");
	}

	return (
		<main className="flex min-h-screen flex-col items-center justify-center text-center">
			<section className="mb-7">
				<h1 className="font-bold text-3xl text-primary">Quizzical</h1>
				<p className="mt-2 text-primary">Some description if needed</p>
			</section>

			<button
				type="button"
				onClick={handleStartQuiz}
				className="h-13 w-48 rounded-2xl bg-primary-light font-medium text-light"
			>
				Start Quiz
			</button>
		</main>
	);
}
