class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {

        const bracketStack = []

        const bracketMap = {
            "(": ")",
            "[": "]",
            "{": "}"
        };

        for(const c of s){

            if(bracketStack.length === 0){
                bracketStack.push(c)
            }else {
                const top = bracketStack.at(-1)
                if(c === bracketMap[top]){
                    bracketStack.pop()
                }else{
                    bracketStack.push(c)
                }
            }
        }

        return bracketStack.length === 0

    }
}
