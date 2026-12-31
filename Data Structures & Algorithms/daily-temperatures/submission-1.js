class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {

        const res = new Array(temperatures.length).fill(0)
        const st = []

        for(let i = 0; i < temperatures.length; i++){

            const curTemp = temperatures[i]

            while(st.length > 0 && curTemp > st.at(-1)[0]){
                const [tmp, id] = st.pop()
                res[id] = i - id
            }

            st.push([curTemp, i])
        }


        return res

    }
}
