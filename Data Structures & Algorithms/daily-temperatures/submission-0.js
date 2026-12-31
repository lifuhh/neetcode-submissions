class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {

        const output = new Array(temperatures.length).fill(0)
        const tStack = []

        for (let i = 0; i < temperatures.length; i++){
            console.log(i)
            const curTemp = temperatures.at(i);

            while(tStack.length > 0 && curTemp > tStack.at(-1)[0]){
                let [lastTemp, lastTempId] = tStack.pop();
                output[lastTempId] = i - lastTempId;
            }

            tStack.push([curTemp, i])
        }

        return output;

    }
}
