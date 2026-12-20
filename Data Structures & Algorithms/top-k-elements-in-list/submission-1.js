class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map();
        const freq = Array.from({length: nums.length +1},()=> []);
        for (const i of nums) {
            map.set(i, (map.get(i) || 0) + 1);
        }

        for (const [n, c] of map.entries()) {
            freq[c].push(n);
        }
        
        const res = [];
        for(let i = freq.length -1; i > 0; i-- ){
           for (const ele of freq[i]){
            res.push(ele);
            if(k == res.length){
                return res;
            }
           }

        }
    }
}
