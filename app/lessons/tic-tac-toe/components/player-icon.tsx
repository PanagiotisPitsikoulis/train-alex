export function PlayerIcon({ player }: { player: "1" | "2" }) {
	if (player === "1") {
		return <div className="size-20 bg-green-500 rounded-full"></div>;
	}

	if (player === "2") {
		return <div className="size-20 bg-red-500 rounded-full"></div>;
	}
}
