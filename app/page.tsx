import Link from "next/link";

export default function IamExported() {
	return (
		<div className="flex flex-col gap-4">
			<Link href={"/lessons/tic-tac-toe"}>Lesson Calendar</Link>
			<Link href={"/lessons/tic-tac-toe"}>Lesson Tic Tac Toe</Link>
			<Link href={"/lessons/tic-tac-toe"}>Lesson Tik Tok Tak Tak</Link>
		</div>
	);
}
