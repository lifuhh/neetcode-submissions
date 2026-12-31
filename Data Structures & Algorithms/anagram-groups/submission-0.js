class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {

        const tbr = []
        const res = new Map()

        for(const s of strs){

            const sOrdered = s.split("").sort().join("")
            if(res.has(sOrdered)){
                res.get(sOrdered).push(s)
            }else{
                res.set(sOrdered, [s])
            }
        }

        for(const vals of res.values()){
            tbr.push(vals)
        }

        return tbr

    }
}
