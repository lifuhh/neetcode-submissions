// const sum = [1, 2, 3].reduce((partialSum, a) => partialSum + a, 0);

class Solution {
    /**
     * @param {number[]} candidates
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum2(candidates, target) {

        candidates.sort((a,b) => a-b)

        const result = []

        function backtracking(ind, arr, remainder){

            if(remainder === 0){
                result.push([...arr])
                return
            }

            // if(ind >= candidates.length) return
            // if(remainder < 0) return

            for(let i = ind; i < candidates.length; i++){
                if (i > ind && candidates[i] === candidates[i - 1]) {
                    continue;
                }
                const curVal = candidates[i]
                if((remainder-curVal) < 0) break;
                arr.push(curVal)
                backtracking(i+1, arr, remainder-curVal)
                arr.pop()
            }

        }

        backtracking(0, [], target)

        return result

    }
}
