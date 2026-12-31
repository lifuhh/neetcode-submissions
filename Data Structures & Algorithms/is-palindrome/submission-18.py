class Solution:
    def isPalindrome(self, s: str) -> bool:
        cleaned_str_list = []

        for c in s:
            if c.isalnum():
                cleaned_str_list.append(c)
        
        cleaned_full_str = "".join(cleaned_str_list).lower()

        return cleaned_full_str == cleaned_full_str[::-1]
