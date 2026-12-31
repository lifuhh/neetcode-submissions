class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {

        const charSet = new Set(s)

        const charMap = {}

        for(const c of charSet){
            charMap[c] = 0
        }

        let maxLen = 0;
        let maxFreq = 0;

        let l = 0;
        let r = 0;

        while(r < s.length){
            const curC = s[r];
            charMap[curC] = charMap[curC] += 1;
            const curCLen = charMap[curC];
            console.log("Cur char - " + curC + " - Count: " + curCLen);
            if(curCLen > maxFreq){
                maxFreq = curCLen;
            }

            const winLen = r - l + 1;

            console.log("Max freq: " + maxFreq);
            console.log("Window len: " + winLen)

            const validLen = (winLen - maxFreq) <= k

            r++;
            if(validLen){
                console.log("L: " + l + ", R: " + r)
                maxLen = Math.max(winLen, maxLen)
                console.log("max len: " + maxLen)
            }else{
                const removedChar = s[l]
                console.log("Removing 1 from: " + removedChar)
                charMap[removedChar] = charMap[removedChar] -= 1
                l++;
            }
        }



        return maxLen;


        
    }
}
