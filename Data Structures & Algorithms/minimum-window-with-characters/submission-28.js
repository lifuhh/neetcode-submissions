class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */


    minWindow(s, t) {

        function hasEverything(tMap, longStrMap){
            let isEqual = true;
            for(const [char, val] of tMap.entries()){
                if(!longStrMap.get(char) || longStrMap.get(char) < val){
                    isEqual = false;
                    break;
                }
            }
            return isEqual;
        }

        let shortestLen = s.length + 1;
        let shortestAns = "";

        if(t === s){
            return t;
        }

        if (t.length > s.length){
            return shortestAns;
        }

        let sLower = s;
        let tLower = t;

        const tUniqChar = new Set(tLower);

        const tMap = new Map();

        for (const c of t){
            tMap.set(c, (tMap.get(c) || 0) + 1);
        }

        console.log(tMap)
        console.log("^ tMap ^")

        let l = 0, r = 0;

        const sMap = new Map();

        for (const c of tUniqChar){
            sMap.set(c, 0);
        }

        while(r < sLower.length){  
            console.log("L: " + l + ", R: " + r)
            console.log(sMap)
            const curLen = r - l + 1;
            const curChar = sLower[r]

            if(!tUniqChar.has(curChar)){
                r++;
                continue;
            }

            sMap.set(curChar, sMap.get(curChar) + 1)
            if(curLen < tLower.length){
                r++;
                continue;
            }


            while(hasEverything(tMap, sMap)){
                let checkLen = r - l + 1;
                const leftMostChar = sLower[l]
                
                if(checkLen < shortestLen){
                    shortestAns = s.substring(l,r+1)
                    shortestLen = Math.min(checkLen, shortestLen)
                }

                if(tUniqChar.has(leftMostChar)){
                    console.log("Cur char: " + leftMostChar + ", Count: " + sMap.get(leftMostChar))
                    sMap.set(leftMostChar, (sMap.get(leftMostChar) || 1) - 1)
                }
                l++;
            }
            r++;
        }

        return shortestAns;


    }
}
