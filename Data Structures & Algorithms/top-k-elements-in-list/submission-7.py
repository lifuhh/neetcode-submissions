class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:

        k_counter = {}
        for num in nums:
            k_counter[num] = k_counter.get(num, 0) + 1
        
        all_pairs = []
        for num,count in k_counter.items():
            all_pairs.append([count, num])
        all_pairs.sort()

        added = 0
        res = []
        
        while added < k:
            item = all_pairs.pop(-1)
            res.append(item[1])
            added += 1

        return res
