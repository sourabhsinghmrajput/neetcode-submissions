class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const arr = [];
        for(let i in nums){
            arr.push([nums[i], i]);
        }
        arr.sort((a,b)=> a[0] - b[0]);
  
        let i = 0;
        let j = arr.length - 1;
        while(i < j){
            const sum = arr[i][0] + arr[j][0];
              console.log(`${arr[i][0]} + ${arr[j][0]} = ${sum}; `);
            if(sum == target) return [Math.min(arr[i][1], arr[j][1]),Math.max(arr[i][1], arr[j][1])];
            else if(sum > target) j--;
            else i++;
        }
        return [];
    } 
}
