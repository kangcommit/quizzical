export interface QuizApiResponse {
	response_code: number;
	results: QuizQuestionApi[];
}

export interface QuizQuestionApi {
	question: string;
	correct_answer: string;
	incorrect_answers: string[];
}

export interface QuizQuestionData {
	id: number;
	question: string;
	options: string[];
	correctAnswer: string;
}
