import { useNavigate } from "react-router";

export default function Results() {
	const navigate = useNavigate();

	return (
		<main>
			<h1>Results</h1>

			<p>Correct: 7</p>
			<p>Incorrect: 3</p>

			<button type="button" onClick={() => navigate("/")}>
				Play Again
			</button>
		</main>
	);
}
