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
        let newStr = s.replace(/[^a-zA-Z0-9]/g,'').toLowerCase()
        return newStr === newStr.split('').reverse().join('')
    }
}
