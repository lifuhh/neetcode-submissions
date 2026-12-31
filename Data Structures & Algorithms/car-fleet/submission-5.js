class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {

        
        const st = [];

        const timeToDestination = [];

        for(let i = 0; i < position.length; i++){
            const carPos = position[i]
            const carSpd = speed[i]
            const distance = target - carPos

            const timeToTarget = distance / carSpd
            timeToDestination.push([carPos, timeToTarget])
        }

        timeToDestination.sort((a,b) => b[0] - a[0])

        for (const c of timeToDestination){
            const [carPos, timeReq] = c;
            st.push(c)
            if(st.length >= 2 && st.at(-1)[1] <= st.at(-2)[1]){
                st.pop();
            }
        }

        return st.length;

    }
}
