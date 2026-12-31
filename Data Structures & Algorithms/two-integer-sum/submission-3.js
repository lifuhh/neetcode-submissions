class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
twoSum(nums, target) {
		let A = [];
		for (let i = 0; i < nums.length; i++) {
			A.push([nums[i], i]); //? [value, index]
		}

		A.sort((a, b) => a[0] - b[0]); //? sort by value in ascending order

		let i = 0;
		let j = nums.length - 1;

		while (i < j) {
			let curVal = A[i][0] + A[j][0];

			if (curVal === target) {
				let firstId = A[i][1];
				let secondId = A[j][1];

				if (firstId < secondId) {
					return [firstId, secondId];
				} else {
					return [secondId, firstId];
				}
			} else if (curVal < target) {
				i++;
			} else {
				j--;
			}
		}

		return [];
	}
}
