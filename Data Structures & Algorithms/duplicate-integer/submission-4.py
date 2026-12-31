class Solution:
    def hasDuplicate(self, nums: List[int]) -> bool:
        seen_set = set()

        for value in nums:
            if value in seen_set:
                return True
            else:
                seen_set.add(value)
        return False
