class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        for i in range(len(nums)):
            num_i = nums[i]

            step = i+1
            for j in nums[i+1:]:
                if num_i + j == target:
                    return [i, step]
                step += 1