class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let l = 0;
        let r = 1;
        let curLen = 1;
        let maxLen = 0;

        if(s.length < 2){
            return s.length;
        }
        
        let dupeCheck = new Set(s[0]);


        while (r < s.length) {
            const curChar = s[r];
            r++;

            if(dupeCheck.has(curChar)){
                maxLen = Math.max(maxLen, curLen);
                curLen = 1;
                l+= 1;
                dupeCheck = new Set(s[l]);
                r = l + 1;
            }else{
                curLen += 1;
                dupeCheck.add(curChar);
            }
        }

        maxLen = Math.max(curLen, maxLen)

        return maxLen;


    }
}
