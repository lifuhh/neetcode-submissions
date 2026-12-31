class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        
        start = 0
        profit = 0
        maxProfit = 0
        initial = 1000

        for i, p in enumerate(prices):
            if p < initial:
                start = i
                initial = p

            if p > initial:
                profit = p - initial
                if profit > maxProfit:
                    maxProfit = profit

        return maxProfit
            