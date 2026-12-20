class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const len = nums.length;
        let res = new Array(len).fill(1);

        for (let i = 1; i < len; i++) {
            res[i] = res[i - 1] * nums[i - 1];
        }
        console.log("res1: ", res);
        let postfix = 1;
        for (let i = len - 1; i >= 0; i--) {
            res[i] = res[i] * postfix;
            postfix = postfix * nums[i]
        }
        console.log("res2: ", res);
        return res;
    }
}
