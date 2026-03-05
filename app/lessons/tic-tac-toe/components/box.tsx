export function Box({
	player,
	onClick,
}: {
	player?: string | null;
	onClick?: () => void;
}) {
	if (player === "1") {
		return <div className="bg-green-500 size-20 rounded-md"></div>;
	}

	if (player === "2") {
		return <div className="bg-red-500 size-20 rounded-md"></div>;
	}

	return (
		<button
			type="button"
			className="bg-blue-500 size-20 rounded-md cursor-pointer hover:bg-blue-400"
			onClick={onClick}
		></button>
	);
}
