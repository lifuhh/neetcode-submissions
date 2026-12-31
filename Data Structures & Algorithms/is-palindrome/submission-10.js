class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */

    isAlphaNumeric(c) {
        return (
            (c >= 'A' && c <= 'Z') ||
            (c >= 'a' && c <= 'z') ||
            (c >= '0' && c <= '9')
        )
    }

    isPalindrome(s) {
        let newStr = ''
        for (const c of s){
            if(this.isAlphaNumeric(c)){
                newStr += c.toLowerCase()
            }
        }

        return newStr === newStr.split('').reverse().join('')
    }
}
