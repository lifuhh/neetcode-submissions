class Solution {
    /**
     * @param {number[][]} grid
     * @return {number}
     */
    maxAreaOfIsland(grid) {

        const directions = [
            [1,0],
            [0,1],
            [-1,0],
            [0,-1]
        ]

        const rows = grid.length
        const cols = grid[0].length

        let result = 0

        function dfs(r,c){
            if(r < 0 || c < 0 || r >= rows || c >= cols) return 0;

            const curVal = grid[r][c]

            if(curVal === "v" || curVal === 0) return 0

            grid[r][c] = "v"
            let res = 1

            for(const [dr, dc] of directions){
                res += dfs(r+dr,c+dc)
            }

            return res

        }

        for(let r = 0; r < rows; r++){
            for(let c = 0; c < cols; c++){

                const curVal = grid[r][c]

                if(curVal === "v") continue
                if(curVal === 0) continue

                result = Math.max(result, dfs(r,c))
            }
        }

        return result

    }
}
