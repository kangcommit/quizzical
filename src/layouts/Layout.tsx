import { Outlet } from "react-router";
import BottomLeftDecoration from "../assets/bottom-left.svg";
import TopRightDecoration from "../assets/top-right.svg";

export default function Layout() {
	return (
		<div className="relative min-h-screen overflow-hidden bg-light">
			{/* Decorations */}
			<img
				src={TopRightDecoration}
				alt=""
				aria-hidden
				className="absolute top-0 right-0 z-0"
			/>

			<img
				src={BottomLeftDecoration}
				alt=""
				aria-hidden
				className="absolute bottom-0 left-0 z-0"
			/>

			{/* Page Content */}
			<main className="relative z-10">
				<Outlet />
			</main>
		</div>
	);
}
