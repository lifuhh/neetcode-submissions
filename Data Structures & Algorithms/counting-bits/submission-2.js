class Solution {
    /**
     * @param {number} n
     * @return {number[]}
     */
    countBits(n) {

        let count = [0]

        if(n === 0) return count;

        const dp = new Map()
        dp.set(0,0)
        
        
        let curMSB = 0
        let nextMSB = 1

        for(let i = 1; i <= n; i++){
            if(i === nextMSB){
                curMSB = nextMSB
                nextMSB = curMSB * 2
            }
            const curBits = 1 + dp.get(i-curMSB)
            dp.set(i, curBits)
            count.push(curBits)
        }

        return count;

        

    }
}
