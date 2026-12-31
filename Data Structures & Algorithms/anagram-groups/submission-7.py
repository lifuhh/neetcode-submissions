class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        
        tbr = defaultdict(list)

        for item in strs:
            counter = defaultdict(int)
            for char in item:
                counter[char] += 1
            # counter.sort() 
            key = tuple(sorted(counter.items()))
            tbr[key].append(item)
        
        final_tbr = []

        for k,v in tbr.items():
            final_tbr.append(v)

        return final_tbr