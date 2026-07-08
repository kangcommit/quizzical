import { Button } from "./Button";

interface ErrorStateProps {
	message: string;
	onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
	return (
		<main className="flex min-h-screen items-center justify-center">
			<div className="max-w-sm rounded-2xl bg-white p-8 text-center shadow-sm">
				<div className="mb-4 text-5xl">⚠️</div>

				<h2 className="font-bold text-primary text-xl">Something went wrong</h2>

				<p className="mt-2 mb-6 text-primary-light">{message}</p>

				<Button onClick={onRetry}>Try Again</Button>
			</div>
		</main>
	);
}
