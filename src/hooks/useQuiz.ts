import { useEffect, useState } from "react";
import { getQuestions } from "../api/quiz";
import type { QuizQuestionData } from "../types/quiz";

export function useQuiz() {
	const [questions, setQuestions] = useState<QuizQuestionData[]>([]);
	const [answers, setAnswers] = useState<Record<number, string>>({});
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		getQuestions()
			.then(setQuestions)
			.catch(() => setError("Unable to load quiz."))
			.finally(() => setLoading(false));
	}, []);

	const selectAnswer = (questionId: number, answer: string) => {
		setAnswers((prev) => ({
			...prev,
			[questionId]: answer,
		}));
	};

	const score = questions.reduce((total, question) => {
		return total + Number(answers[question.id] === question.correctAnswer);
	}, 0);

	return {
		questions,
		answers,
		loading,
		error,
		score,
		selectAnswer,
	};
}
