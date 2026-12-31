class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {

        const s1Map = new Map();
        let s2Map = new Map();

        const subStrLen = s1.length

        for (const c of s1){
            s1Map.set(c, (s1Map.get(c) || 0) + 1 )
        }

        console.log(s1Map)

        let l = 0, r = 0

        

        while(r < s2.length){

            console.log("NEW: " + "(L: " + l + ", R: " + r + ")")

            const curC = s2[r]
            const curLen = r - l + 1


            if(s1Map.get(curC) == undefined){
                r++;
                l = r;
                s2Map = new Map()
                continue
            }

            s2Map.set(curC, (s2Map.get(curC) || 0) + 1 )

            if(curLen > subStrLen){
                s2Map.set(s2[l], s2Map.get(s2[l])-1)
                l++;
                continue;
            }else if (curLen < subStrLen){
                r++;
            }else{
                let isSame = true;

                for (const [key, value] of s1Map.entries()) {
                    if(s2Map.get(key) !== value){
                        s2Map.set(s2[l], s2Map.get(s2[l])-1)
                        l++;
                        r++;
                        isSame = false;
                        break;
                    }
                }

                if(isSame) return true;
            }
        }
        console.log(s2Map)
        return false;

    }
}
