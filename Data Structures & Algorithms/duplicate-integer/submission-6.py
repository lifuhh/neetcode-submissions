class Solution:
    def hasDuplicate(self, nums: List[int]) -> bool:
        seen_tally = defaultdict(int)
        for i, val in enumerate(nums):
            if(seen_tally[val]) != 0:
                return True
            seen_tally[val] += 1

        return False