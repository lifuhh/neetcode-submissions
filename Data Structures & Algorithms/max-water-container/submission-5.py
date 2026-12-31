class Solution:
    def maxArea(self, heights: List[int]) -> int:
        
        tbr = 0
        left,right = 0, len(heights)-1

        while left < right:

            tbr = max(tbr, min(heights[left],heights[right]) * (right-left))
            if heights[left] < heights[right]:
                left += 1
            elif heights[left] >= heights[right]:
                right -= 1
            

        return tbr
