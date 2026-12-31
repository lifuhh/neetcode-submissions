class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */

    compare(sMap, tMap) {

        for( const [k,v] of tMap.entries()){
            if(!sMap.has(k) || sMap.get(k) < v){
                return false
            }
        }

        return true
    }

    minWindow(s, t) {

        let minLen = Infinity
        let res = ""

        if(t.length > s.length) return res
        if(t === s) return t

        const tMap = new Map()
        for(const c of t){
            tMap.set(c, (tMap.get(c) || 0) + 1)
        }

        let sMap = new Map()
        let l = 0
        for(let r = 0; r < s.length; r++){
            const curChar = s[r]

            if(!tMap.has(curChar)){
                continue
            }

            sMap.set(curChar, (sMap.get(curChar) || 0) + 1)
            if(r - l + 1 < t.length) continue

            while(this.compare(sMap, tMap)){
                if(r - l + 1 < minLen){
                    res = s.substring(l, r+1)
                    minLen = (r - l + 1)
                }
                const curLeftChar = s[l]
                if (tMap.has(curLeftChar)) {
                    sMap.set(curLeftChar, sMap.get(curLeftChar) - 1);
                    if (sMap.get(curLeftChar) === 0) {
                        sMap.delete(curLeftChar);
                    }
                }
                l++;
            }


        }


        return res

    }
}
