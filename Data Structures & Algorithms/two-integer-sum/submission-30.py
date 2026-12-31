class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        reference = []
        for i, num in enumerate(nums):
            reference.append([num, i])

        reference.sort()
        i,j = 0, len(nums) - 1
        while(i<j):
            current_val = reference[i][0] + reference[j][0]
            if current_val == target:
                return [min(reference[i][1],reference[j][1]),max(reference[i][1],reference[j][1])]
            elif current_val < target:
                i += 1
            else:
                j -= 1
        return []