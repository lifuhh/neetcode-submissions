class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */

    binary_search(l, r, arr, target){

        if(l>r) return false;

        const mid = l + Math.floor((r-l) / 2)

        if(arr.at(mid) === target) return true;

        if(arr.at(mid) < target){
            return this.binary_search(mid+1, r, arr, target)
        }
        return this.binary_search(l, mid-1, arr, target)
    }

    searchMatrix(matrix, target) {

        if(target < matrix[0][0]) return false;

        for(let i = 0; i < matrix.length; i++){
            const row = matrix[i]
            const maxVal = row.at(-1)
            if(target === maxVal) return true;
            if(target > maxVal) continue;

            const result = this.binary_search(0, row.length-1, row, target)
            if(result) return true;
        }

        return false;
    }
}
