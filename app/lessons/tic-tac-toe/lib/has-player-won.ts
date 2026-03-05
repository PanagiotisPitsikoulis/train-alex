import { GameState } from "../components/game-grid";

const winningLines = [
	["1", "2", "3"],
	["4", "5", "6"],
	["7", "8", "9"],
	["1", "4", "7"],
	["2", "5", "8"],
	["3", "6", "9"],
	["1", "5", "9"],
	["3", "5", "7"],
];

export function hasPlayerWon(gameState: GameState): string | null {
	for (const line of winningLines) {
		const [a, b, c] = line;
		if (
			gameState[a] &&
			gameState[a] === gameState[b] &&
			gameState[a] === gameState[c]
		) {
			return gameState[a];
		}
	}
	return null;
}
