class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {    
        let seen = new Set();
        for (let ele of nums){
            if(seen.has(ele)) return true;
            seen.add(ele);
        }
        
        return false;
    }
}
