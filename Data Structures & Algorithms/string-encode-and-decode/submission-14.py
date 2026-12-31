class Solution:

    def encode(self, strs: List[str]) -> str:
        encoded_str = ""
        
        for item in strs:
            item_len = len(item)
            encoded_str += str(item_len) + '*' + item
        
        return encoded_str


    def decode(self, s: str) -> List[str]:
        decoded_arr = []

        while s != "":
            num_marker_location = s.index('*')
            encoded_item_len = int(s[0:num_marker_location])
            
            start_of_str = num_marker_location+1 
            end_of_str = num_marker_location+1+encoded_item_len
            decoded_arr.append(s[start_of_str:end_of_str])

            s = s[end_of_str:]
        return decoded_arr


# optimizations: dont cut the string, just remember an index
# optimization 2: for encode, put in arr first, then "".join(arr_name) - as 'join' works out total size first then copy each piece once. current implementation repeatedly copy everything built so far into a new longer string if string gets too long