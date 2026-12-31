class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {

        const maxL = new Array(height.length).fill(0);
        maxL[0] = height[0];
        const maxR = new Array(height.length).fill(0);
        maxR[height.length-1] = height[height.length-1];
        const waterStored = new Array(height.length);


        for(let i = 1; i < height.length; i++){
            maxL[i] = Math.max(maxL[i-1], height[i]);
        }
        maxL[0] = 0;


        for(let i = height.length-2; i >= 0; i--){
            maxR[i] = Math.max(height[i], maxR[i+1]);
        }

        maxR[height.length-1] = 0;

        for (let i = 0; i < height.length; i++){
            let water = Math.min(maxL[i], maxR[i]) - height[i];
            console.log(water);
            waterStored[i] = water >= 0 ? water : 0;
            console.log(waterStored);
        }

        console.log(maxL);
        console.log(maxR);

        let tally = 0;

        for (const unit of waterStored){
            tally += unit;
        }

        return tally;
        

    }
}
