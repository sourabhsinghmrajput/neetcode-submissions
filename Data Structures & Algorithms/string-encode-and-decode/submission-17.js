class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        let res = [];
        for (const s of strs) {
            res.push(String(s.length), "#", s);
        }
        console.log("encode res:", res);
        return res.join("");
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const res = [];
        let i = 0;
        while (i < str.length) {
            let j = i;
            while (str[j] !== "#") {
                j++;
            }
            let len = parseInt(str.substring(i, j));
            i = j + 1;
            j = i + len;
            let word = str.substring(i, j);
            res.push(word);
            i = j;
        }
        console.log("decode res:", res);
        return res;
    }
}
