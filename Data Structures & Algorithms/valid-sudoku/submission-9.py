# 0 [0,1,2 | 3,4,5 | 6,7,8]
# 1 [0,1,2 | 3,4,5 | 6,7,8]
# 2 [0,1,2 | 3,4,5 | 6,7,8]
# --------------------------
# 3
# 4
# 5
# --------------------------
# 6 
# 7
# 8

class Solution:
    def isValidSudoku(self, board: List[List[str]]) -> bool:
        empty_field = "."

        # rows
        for i in range(9):
            uniq_set = set()
            for val in board[i]:
                if val != empty_field and val in uniq_set:
                    return False
                uniq_set.add(val)
        
        # columns

        col_id = 0
        uniq_set = set()

        while col_id < 9:
            for i in range(9):
                val = board[i][col_id]
                if val != empty_field and val in uniq_set:
                    return False
                uniq_set.add(val)
            uniq_set = set()
            col_id += 1
        
        for start_row in (0, 3, 6):
            for start_col in (0, 3, 6):
                uniq_set = set()
                for i in range(3):
                    for j in range(3):
                        val = board[start_row+i][start_col+j]
                        if val != "." and val in uniq_set:
                            return False
                        uniq_set.add(val)

        # 0,0 | 0,1 | 0,2 || 0,3 | 0,4 | 0,5
        # 1,0 | 1,1 | 1,2 || 1,3 | 1,4 | 1,5
        # 2,0 | 2,1 | 2,2 || 2,3 | 2,4 | 2,5
                
                                                # 3,6 | 3,7 | 3,8
                                                # 4,6 | 4,7 | 4,8
                                                # 5,6 | 5,7 | 5,8


        return True





