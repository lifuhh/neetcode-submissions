class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        
        tracker = {}

        for id,val in enumerate(strs):
            breakdown = tuple(sorted(val))
            
            if breakdown not in tracker:
                tracker[breakdown] = []
            tracker[breakdown].append(val)

        return list(tracker.values())