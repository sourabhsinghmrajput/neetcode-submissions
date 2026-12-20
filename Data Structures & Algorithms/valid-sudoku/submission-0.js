class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const rowMap = new Map();
        const colMap = new Map();
        const boxMap = new Map();

        for (let r = 0; r < board.length; r++) {
            for (let c = 0; c < board[r].length; c++) {
                let val = board[r][c];
                if (val === ".") continue;

                let b = Math.floor(r / 3) * 3 + Math.floor(c / 3);

                if (!rowMap.has(r)) rowMap.set(r, new Set());
                if (!colMap.has(c)) colMap.set(c, new Set());
                if (!boxMap.has(b)) boxMap.set(b, new Set());

                const rowSet = rowMap.get(r);
                const colSet = colMap.get(c);
                const boxSet = boxMap.get(b);

                if(rowSet.has(val)) return false;
                if(colSet.has(val)) return false;
                if(boxSet.has(val)) return false;

                rowSet.add(val);
                colSet.add(val);
                boxSet.add(val);
            }
        }

        return true;
    }
}
