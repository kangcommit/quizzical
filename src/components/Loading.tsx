export function Loading() {
	return (
		<main className="flex min-h-screen items-center justify-center">
			<div className="flex flex-col items-center gap-4">
				<div className="size-10 animate-spin rounded-full border-4 border-light-200 border-t-primary" />

				<div className="text-center">
					<h2 className="font-semibold text-lg text-primary">Loading Quiz</h2>

					<p className="mt-1 text-primary-light">Preparing your questions...</p>
				</div>
			</div>
		</main>
	);
}
