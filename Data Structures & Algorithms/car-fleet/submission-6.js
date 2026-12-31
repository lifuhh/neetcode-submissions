class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {

        const st = []

        const carList = []

        for(let i = 0; i < position.length; i++){
            const timeToDestination = (target - position[i]) / speed[i]
            const newCar = [position[i], timeToDestination]
            carList.push(newCar)
        }

        carList.sort((a,b) => b[0] - a[0])

        for(const car of carList){

            const [carPos, carPace] = car
            st.push(car)

            if(st.length >= 2 && st[st.length-1][1] <= st[st.length-2][1]){
                st.pop()
            }
        }

        return st.length


    }
}
