import { Dispatch, SetStateAction } from "react";
import { Box } from "./box";
import { hasPlayerWon } from "../lib/has-player-won";

export type GameState = Record<string, string | null>;

export function GameGrid({
	gameState,
	setGameState,
	playerTurn,
	setPlayerTurn,
}: {
	gameState: GameState;
	setGameState: Dispatch<SetStateAction<GameState>>;
	playerTurn: string;
	setPlayerTurn: Dispatch<SetStateAction<string>>;
}) {
	const winner = hasPlayerWon(gameState);

	function handleClick(cell: string) {
		if (gameState[cell] !== null) return;
		if (winner) return;

		setGameState({ ...gameState, [cell]: playerTurn });
		setPlayerTurn(playerTurn === "1" ? "2" : "1");
	}

	return (
		<div className="grid grid-cols-3 gap-3">
			<Box player={gameState["1"]} onClick={() => handleClick("1")} />
			<Box player={gameState["2"]} onClick={() => handleClick("2")} />
			<Box player={gameState["3"]} onClick={() => handleClick("3")} />
			<Box player={gameState["4"]} onClick={() => handleClick("4")} />
			<Box player={gameState["5"]} onClick={() => handleClick("5")} />
			<Box player={gameState["6"]} onClick={() => handleClick("6")} />
			<Box player={gameState["7"]} onClick={() => handleClick("7")} />
			<Box player={gameState["8"]} onClick={() => handleClick("8")} />
			<Box player={gameState["9"]} onClick={() => handleClick("9")} />
		</div>
	);
}
