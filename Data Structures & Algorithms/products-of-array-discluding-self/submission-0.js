class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const len = nums.length;
        let res = new Array(len).fill(0);
        let pre = new Array(len).fill(1);
        let post = new Array(len).fill(1);

        pre[0] = 1;
        post[len - 1] = 1;
        for (let i = 1; i < len; i++) {
            pre[i] = pre[i - 1] * nums[i - 1];
        }
        console.log("pre: ", pre);
        for (let i = len - 2; i >= 0; i--) {
            post[i] = post[i + 1] * nums[i + 1];
        }
        console.log("post: ", post);
        for (let i = 0; i < len; i++) {
            res[i] = pre[i] * post[i];
        }
        return res;
    }
}
