import { tv } from "tailwind-variants";
import type { QuizQuestionData } from "../types/quiz";

interface QuizQuestionProps {
	question: QuizQuestionData;
	selected?: string;
	onSelect?: (answer: string) => void;
	showResult?: boolean;
}

const optionStyles = tv({
	base: [
		"inline-flex min-w-16 justify-center rounded-lg px-2 py-1 font-medium text-primary text-xs transition-colors",
	],
	variants: {
		state: {
			default: "border border-primary-light hover:bg-light-200",
			selected: "bg-light-200",
			correct: "bg-success",
			incorrect: "bg-danger opacity-60",
			disabled: "border border-primary-light",
		},
		interactive: {
			true: "cursor-pointer",
			false: "cursor-default",
		},
	},
	defaultVariants: {
		state: "default",
	},
});

export function QuizQuestion({
	question,
	selected,
	onSelect,
	showResult,
}: QuizQuestionProps) {
	return (
		<fieldset className="flex flex-col">
			<legend className="mb-3 font-bold text-primary">
				{question.question}
			</legend>

			<ul className="mb-3.5 flex flex-wrap gap-3">
				{question.options.map((option) => {
					const id = `${question.id}-${option}`;

					const isSelected = selected === option;
					const isCorrect = option === question.correctAnswer;

					const state = (() => {
						if (!showResult) {
							return isSelected ? "selected" : "default";
						}

						if (isCorrect) {
							return "correct";
						}

						if (isSelected) {
							return "incorrect";
						}

						return "disabled";
					})();

					return (
						<li key={option}>
							<input
								id={id}
								type="radio"
								disabled={showResult}
								name={`question-${question.id}`}
								value={option}
								checked={selected === option}
								onChange={() => onSelect?.(option)}
								className="sr-only"
							/>

							<label
								htmlFor={id}
								className={optionStyles({
									state,
									interactive: !showResult,
								})}
							>
								{option}
							</label>
						</li>
					);
				})}
			</ul>

			<hr className="mb-4 text-light-100" />
		</fieldset>
	);
}
