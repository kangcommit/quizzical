import type { ButtonHTMLAttributes } from "react";
import { tv } from "tailwind-variants";

const buttonStyles = tv({
	base: [
		"cursor-pointer",
		"bg-primary-light",
		"text-light",
		"transition-opacity",
		"hover:opacity-90",
		"disabled:cursor-not-allowed",
		"disabled:bg-light-200",
		"disabled:text-primary-light",
		"disabled:hover:opacity-100",
	],
	variants: {
		size: {
			sm: "rounded-xl px-5.5 py-2 text-xs",
			md: "rounded-xl px-7 py-2 text-sm",
			lg: "rounded-2xl px-15 py-4",
		},
	},
	defaultVariants: {
		size: "md",
		intent: "primary",
	},
});

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	size?: "sm" | "md" | "lg";
}

export function Button({
	className,
	size,
	type = "button",
	...props
}: ButtonProps) {
	return (
		<button
			type={type}
			className={buttonStyles({
				size,
				className,
			})}
			{...props}
		/>
	);
}
