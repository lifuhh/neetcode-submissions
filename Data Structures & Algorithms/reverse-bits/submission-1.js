class Solution {
    /**
     * @param {number} n - a positive integer
     * @return {number} - a positive integer
     */
    reverseBits(n) {

        let bitsdone = 0
        let reversed = ""

        while(n !== 0){

            const lastbit = n % 2
            reversed += lastbit
            n = n >>> 1
            bitsdone += 1
        }

        while(bitsdone !== 32){
            reversed += "0"
            bitsdone += 1
        }

        console.log("reversed: " + reversed)

        reversed = parseInt(reversed,2)
        return reversed
    }
}
