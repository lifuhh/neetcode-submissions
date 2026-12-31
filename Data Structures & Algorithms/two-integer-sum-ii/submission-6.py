class Solution:
    def twoSum(self, numbers: List[int], target: int) -> List[int]:
        left, right = 0, len(numbers)-1

        while left < right:
            tally = numbers[left] + numbers[right]

            if(tally == target):
                return [1+left, 1+right]
            elif tally < target:
                left += 1
            else:
                right -= 1


        return []