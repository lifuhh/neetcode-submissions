class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {

        if(s1.length > s2.length) return false
        if(s1 === s2) return true

        const s1Map = new Map()

        for(const c of s1){
            s1Map.set(c, (s1Map.get(c) || 0) + 1)
        }

        let s2Map = new Map()
        let l = 0

        for(let r = 0; r < s2.length; r++){
            const curChar = s2[r]
            if(!s1Map.has(curChar)){
                l = r+1
                s2Map = new Map()
                continue
            }

            s2Map.set(curChar, (s2Map.get(curChar) || 0) + 1)
            console.log("huh")

            let s2Len = r - l + 1
            if(s2Len === s1.length){

                let equal = true

                console.log("checking..")
                console.log(s1Map.entries())
                console.log(s2Map.entries())
                for (const [k,v] of s1Map.entries()){
                    if(s2Map.get(k) !== v){
                        equal = false
                        s2Map.set(s2[l], s2Map.get(s2[l]) - 1)
                        l++
                        break
                    }
                }
                if(equal) return true
            }else if(s2Len > s1.length){
                s2Map.set(s2[l], s2Map.get(s2[l]) - 1)
                l++
            }
        }

        return false



    }
}
