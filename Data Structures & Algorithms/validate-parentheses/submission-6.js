class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {

        const stack = []

        const pairingDict = new Map(
            [
                ["}", "{"],
                [")", "("],
                ["]", "["],
            ]
        )

        const openingSet = new Set(["[", "{", "("])
        const closingSet = new Set(["]", "}", ")"])

        for(const c of s){
            if(stack.length !== 0){
                console.log("Length aint 0")
                console.log(stack)
                    console.log("Conditional for: " + c)
                    console.log(c)
                    console.log(pairingDict.get(c))
                if(pairingDict.get(c) === stack.at(-1)){
                    stack.pop()
                }else{
                    stack.push(c)
                }
            }else{
                stack.push(c)
            }
        }

        console.log(stack)
        return stack.length === 0

    }
}
