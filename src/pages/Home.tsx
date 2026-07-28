import { useNavigate } from "react-router";
import { Button } from "../components/Button";

export default function Home() {
	const navigate = useNavigate();

	function handleStartQuiz() {
		navigate("/quiz");
	}

	return (
		<main className="flex min-h-screen flex-col items-center justify-center">
			<section className="mb-7 text-center">
				<h1 className="font-bold text-3xl text-primary">Quizzical</h1>
				<p className="mt-2 text-primary">
					A fun trivia app to test your knowledge
				</p>
			</section>

			<Button size="lg" onClick={handleStartQuiz}>
				Start Quiz
			</Button>
		</main>
	);
}
