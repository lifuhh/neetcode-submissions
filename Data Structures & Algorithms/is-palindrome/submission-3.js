class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {

        const isAlphaNumRegex = /[a-zA-Z0-9]/;
        let trimmedStr = s.trim();

        let startId = 0;
        let endId = trimmedStr.length - 1;

        while(endId > startId){
            let startChar = trimmedStr[startId].toLowerCase();
            let endChar = trimmedStr[endId].toLowerCase();

            if(!isAlphaNumRegex.test(endChar)){
                endId -= 1;
                continue;
            }else if(!isAlphaNumRegex.test(startChar)){
                startId += 1;
                continue;
            }

            if(startChar !== endChar){
                return false;
            }else{
                startId += 1;
                endId -= 1;
            }
        }

        return true;

    }
}
