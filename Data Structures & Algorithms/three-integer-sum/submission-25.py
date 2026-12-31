class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        nums.sort()

        res=[]

        for id,first in enumerate(nums):
            if(id > 0) and first == nums[id-1]:
                continue
            left,right = id+1, len(nums)-1

            while left < right:
                three_sum = first+nums[left]+nums[right]
                
                if three_sum == 0:
                    res.append((first, nums[left], nums[right]))
                    left += 1
                    right -= 1
                    while left < right and nums[left] == nums[left - 1]:
                        left += 1

                elif three_sum < 0:
                    left += 1
                else:
                    right -= 1
            
        return [list(t) for t in res]