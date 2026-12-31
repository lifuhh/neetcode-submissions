class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        
        s_tally, t_tally = {}, {}
        for i in range(len(s)):
            s_tally[s[i]] = s_tally.get(s[i], 0) + 1
            t_tally[t[i]] = t_tally.get(t[i], 0) + 1

        return s_tally == t_tally

# O(n+m) time, n = len of s,  m = len of t
# O(1) space