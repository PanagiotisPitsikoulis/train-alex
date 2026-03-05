"use client";
import Link from "next/link";
import { PlayerIcon } from "./components/player-icon";
import { GameGrid } from "./components/game-grid";
import { useEffect, useRef, useState } from "react";
import { hasPlayerWon } from "./lib/has-player-won";

export default function IamExported() {
	const [gameStarted, setGameStarted] = useState(false);
	const [playerTurn, setPlayerTurn] = useState("1");
	const [player0neScore, setPlayer0neScore] = useState(0);
	const [playerTwoScore, setPlayerTwoScore] = useState(0);

	const [gameState, setGameState] = useState<Record<string, string | null>>({
		"1": null,
		"2": null,
		"3": null,
		"4": null,
		"5": null,
		"6": null,
		"7": null,
		"8": null,
		"9": null,
	});

	const playerOneName = "Alex";

	const playerTwoName = "Pitsi";

	const winner = hasPlayerWon(gameState);
	const scoreUpdated = useRef(false);

	useEffect(() => {
		if (winner && !scoreUpdated.current) {
			scoreUpdated.current = true;
			if (winner === "1") {
				setPlayer0neScore((s) => s + 1);
				alert(`${playerOneName} wins!`);
			}
			if (winner === "2") {
				setPlayerTwoScore((s) => s + 1);
				alert(`${playerTwoName} wins!`);
			}
		}
		if (!winner) {
			scoreUpdated.current = false;
		}
	}, [winner]);

	function resetGame() {
		setGameState({
			"1": null,
			"2": null,
			"3": null,
			"4": null,
			"5": null,
			"6": null,
			"7": null,
			"8": null,
			"9": null,
		});
		setPlayerTurn("1");
	}

	return (
		<div>
			<Link href={"/"} className="underline">
				Back
			</Link>
			<div className="size-5 sr-hidden"></div>
			{!gameStarted || winner ? (
				<button
					type="button"
					className="text-blue-400"
					onClick={() => {
						resetGame();
						setGameStarted(true);
					}}
				>
					{winner ? "Next Game" : "Start Game"}
				</button>
			) : null}
			<div className="size-5 sr-hidden"></div>
			<div className={!gameStarted ? "pointer-events-none opacity-50" : ""}>
				<GameGrid
					playerTurn={playerTurn}
					setPlayerTurn={setPlayerTurn}
					gameState={gameState}
					setGameState={setGameState}
				></GameGrid>
			</div>
			<div className="size-5 sr-hidden"></div>
			{gameStarted && (
				<div className="flex items-start justify-end">
					<p>
						{winner
							? `Player ${winner} wins!`
							: `It's player ${playerTurn}s' turn`}
					</p>
				</div>
			)}
			<div className="size-20 sr-hidden"></div>
			<div className="flex flex-row gap-20 justify-around">
				<PlayerIcon player="1" />
				<PlayerIcon player="2" />
			</div>
			<div className="size-5 sr-hidden"></div>
			<div className="flex flex-row gap-20 justify-around">
				<p>
					{playerOneName}: {player0neScore}
				</p>
				<p>
					{playerTwoName}: {playerTwoScore}
				</p>
			</div>
		</div>
	);
}
