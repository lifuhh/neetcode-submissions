class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */

    isColValid(board, colId){

        const seen = new Set();

        for(let i = 0; i < 9; i++){
            const val = board[i][colId];
            if(val !== '.'){
                if(seen.has(val)){
                    return false;
                }else{
                    seen.add(val);
                }
            }
        }
        return true;
    }

    isSquareValid(board, x) {

        const curRow = Math.floor(x/3) * 3;
        const curCol = (x % 3) * 3;

        const values = new Set();

        for(let i = curRow; i < curRow + 3; i++){
            for (let j = curCol; j < curCol + 3; j++){
                const curVal = board[i][j];

                if(curVal !== "."){
                    if(values.has(curVal)){
                        return false;
                    }else{
                        values.add(curVal);
                    }
                }
            }
        }
        return true;
    }

    isValidSudoku(board) {
        // 9*9: (0*3) + 0-2, (1*3) + 0-2, (2*3) + 0-2;

        // checks all rows
        for (let i = 0; i < 9; i++) {
            
            // checks all cols
            if(!this.isColValid(board, i)) return false;
            // checks all squares
            if(!this.isSquareValid(board, i)) return false;

            const curRow = board[i];
            const curRowSet = new Set();

            for(const val of curRow) {
                if(val !== "."){
                    if(curRowSet.has(val)){
                        return false;
                    }else{
                        curRowSet.add(val);
                    }
                }
            }
        }
        return true;


    }
}
