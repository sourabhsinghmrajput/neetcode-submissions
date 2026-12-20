class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map();

        for (let str of strs) {
            //single str.
            //create hash
            const currArr = new Array(26).fill(0);
            for (let i = 0; i < str.length; i++) {
                currArr[str.charCodeAt(i) - "a".charCodeAt(0)]++;
            }
            const key = currArr.join();
            //store
            if (map.has(key)) {
                const cv = map.get(key);
                map.set(key, [...cv, str]);
            } else {
                 map.set(key, [str]);
            }
           
        }
        const res = [...map.values()] || [];
        return res;
    }
}
