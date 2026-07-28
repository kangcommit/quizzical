import { decode } from "html-entities";
import { shuffle } from "../lib/shuffle";
import type { QuizApiResponse, QuizQuestionData } from "../types/quiz";

export async function getQuestions(): Promise<QuizQuestionData[]> {
	const response = await fetch(
		"https://opentdb.com/api.php?amount=10&type=multiple",
	);

	if (!response.ok) {
		throw new Error("Failed to fetch questions.");
	}

	const data: QuizApiResponse = await response.json();

	return data.results.map((question, index) => ({
		id: index + 1,
		question: decode(question.question),
		options: shuffle([
			...question.incorrect_answers.map((answer) => decode(answer)),
			decode(question.correct_answer),
		]),
		correctAnswer: decode(question.correct_answer),
	}));
}
