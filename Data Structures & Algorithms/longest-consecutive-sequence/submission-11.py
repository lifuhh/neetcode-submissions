class Solution:
    def longestConsecutive(self, nums: List[int]) -> int:
        
        longest = 0
        nums_set = set()

        for val in nums:
            nums_set.add(val)
        

        for val in nums_set:

            if val - 1 in nums_set:
                continue
            
            cur_len = 1
            cur_val = val

            while(cur_val+1) in nums_set:
                cur_len += 1
                cur_val += 1
            
            longest = max(longest, cur_len)

        return longest