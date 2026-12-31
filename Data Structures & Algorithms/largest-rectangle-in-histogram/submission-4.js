class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights) {

        const st = []
        let maxArea = 0;

        for (let i = 0; i < heights.length; i++){
            const curHeight = heights[i]
            let start = i;
            while(st.length > 0 && curHeight < st.at(-1)[1]){
                const [startId, poppedHeight] = st.pop()
                maxArea = Math.max(maxArea, poppedHeight * (i - startId))
                start = startId
            }

            st.push([start, curHeight])
        }

        for(const [startId, height] of st){
            maxArea = Math.max(maxArea, height * (heights.length - startId))
        }

        return maxArea
    }
}
