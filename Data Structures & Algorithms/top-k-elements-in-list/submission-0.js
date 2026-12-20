class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map();
        const pq = [];
        for (const i of nums) {
            const key = i;
            if (!map.has(key)) {
                map.set(key, 0);
            }
            map.set(key, map.get(key) + 1);
        }

        for (const [n, c] of map.entries()) {
            pq.push([c, n]);
            pq.sort((a, b) => {
                if (a[0] == b[0]) {
                    return a[1] - b[1];
                }
                return a[0] - b[0];
            });

            if(pq.length > k){
                pq.shift();
            }
        }

        return pq.map( e => e[1]);
    }
}
