class Solution:
    def hasDuplicate(self, nums: List[int]) -> bool:
        x = {}
        for num in nums:
            if num in x:
                return True
            else:
                x[num] = 1
        return False