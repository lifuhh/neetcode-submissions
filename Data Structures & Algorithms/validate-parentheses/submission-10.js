class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {

        const st = []

        const sMap = new Map()
        sMap.set("[", "]")
        sMap.set("(", ")")
        sMap.set("{", "}")

        const openSet = new Set(sMap.keys())

        for(const c of s){
            console.log(st)
            if(st.length === 0 || openSet.has(c)){
                st.push(c)
                continue
            } else {
                const latest = st.at(-1)
                if(c === sMap.get(latest)){
                    st.pop()
                }else{
                    return false
                }
            }
        }

        return st.length === 0

    }
}
