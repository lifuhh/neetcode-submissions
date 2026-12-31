class Solution {
    /**
     * @param {string} s
     * @return {string[][]}
     */



    partition(s) {

        const res = []
        const partition = []


        function isPali(s,i,j){

            while(i < j){
                if(s[i] !== s[j]){
                    return false;
                }
                i++
                j--
            }

            return true

        }

        function backtracking(i){

            if(i >= s.length){
                res.push([...partition])
                return
            }

            for(let j = i; j < s.length; j++){

                if(isPali(s,i,j)){
                    partition.push(s.substring(i,j+1))
                    backtracking(j+1)
                    partition.pop()
                }
            }
        }


        backtracking(0)
        
        return res


    }
}
