class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {

        const charMap = new Map()
        let longest = 0
        let maxFreq = 0

        let l = 0, r = 0

        while(r < s.length){
            charMap.set(s[r], (charMap.get(s[r]) || 0) + 1)
            const curCharLen = charMap.get(s[r])
            maxFreq = Math.max(maxFreq, curCharLen)

            while((r - l + 1 - maxFreq) > k){
                charMap.set(s[l], charMap.get(s[l]) - 1)
                l++
            }

            longest = Math.max(longest, r - l + 1)
            r++
        }

        return longest
    }
}
