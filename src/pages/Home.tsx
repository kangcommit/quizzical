import { useNavigate } from "react-router";

export default function Home() {
	const navigate = useNavigate();

	return (
		<main>
			<h1>Quiz App</h1>

			<button type="button" onClick={() => navigate("/quiz")}>
				Start Quiz
			</button>
		</main>
	);
}
