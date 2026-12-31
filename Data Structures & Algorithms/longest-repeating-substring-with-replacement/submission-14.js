class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {

        let charCount = new Map()
        let maxLen = 0
        let maxFreq = 0

        let l = 0

        for(let r = 0; r < s.length; r++){

            charCount.set(s[r], (charCount.get(s[r]) || 0) + 1)
            const curCharCount = charCount.get(s[r])
            maxFreq = Math.max(maxFreq, curCharCount)
            
            while(r - l + 1 - maxFreq > k ){
                charCount.set(s[l], charCount.get(s[l]) - 1)
                l++
            }

            maxLen = Math.max(maxLen, r - l + 1)

        }

        return maxLen

    }
}
