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
                s2Map = new Map()
                l = r+1
                continue
            }
            s2Map.set(curChar, (s2Map.get(curChar) || 0) + 1)

            if(r - l + 1 === s1.length){
                let equal = true
                //start comparison
                for(const [k,v] of s1Map){
                    if(s2Map.get(k) === v){
                        continue
                    }else{
                        s2Map.set(s2[l], s2Map.get(s2[l]) - 1 )
                        l++
                        equal = false
                        break
                    }
                }
                if(equal) return true
            }else if(r - l + 1 > s1.length){
                s2Map.set(s2[l], s2Map.get(s2[l]) - 1 )
                l++
            }
        }

        return false

    }
}
