

class Solution {
    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid) {

		let tally = 0;
		if (grid.length === 0) return tally;

		const rows = grid.length;
		const cols = grid[0].length;

		let visited = Array(rows).fill().map(() => Array(cols).fill(false));

		const bfs = (r, c) => {
			const directions = [
				[-1, 0],
				[0, -1],
				[1, 0],
				[0, 1],
			];

			const queue = new Queue();
			queue.push([r, c]);
            visited[r][c] = true;

			while (queue.size() > 0) {
				const coordinates = queue.pop();
				const [row, col] = coordinates;

				for (const [dr, dc] of directions) {
					const newR = row + dr;
					const newC = col + dc;

					if (
						newR >= 0 &&
						newR < rows &&
						newC >= 0 &&
						newC < cols &&
						grid[newR][newC] === '1' &&
						!visited[newR][newC]
					) {
                        queue.push([newR, newC])
                        visited[newR][newC] = true
					}
				}
			}
		};

		for (let r = 0; r < rows; r++) {
			for (let c = 0; c < cols; c++) {
				const gridVal = grid[r][c];

				if (gridVal === '1' && !visited[r][c]) {
					bfs(r, c);
                    tally += 1
				}
			}
		}

        return tally;

    }
}
