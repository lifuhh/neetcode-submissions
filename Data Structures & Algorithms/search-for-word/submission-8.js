class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {

        const rows = board.length;
        const cols = board[0].length;

        function dfs(r, c, idx){
            if(idx === word.length) return true;

            if(r < 0 || c < 0 || r >= rows || c>= cols || board[r][c] !== word[idx] || board[r][c] === "#"){
                return false
            }

            const temp = board[r][c]
            board[r][c] = "#"

            const res = dfs(r+1, c, idx+1) ||
                        dfs(r-1, c, idx+1) ||
                        dfs(r, c+1, idx+1) ||
                        dfs(r, c-1, idx+1);

            // board[r][c] = temp;
            board[r][c] = word[idx];
            return res;

        }

        for(let i = 0; i < rows; i++){
            for(let j = 0; j < cols; j++){
                if(dfs(i,j,0)) return true;
            }
        }

        return false;

    }
}