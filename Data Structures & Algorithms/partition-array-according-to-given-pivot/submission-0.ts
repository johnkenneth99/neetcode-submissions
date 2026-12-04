class Solution {
    /**
     * @param {number[]} nums
     * @param {number} pivot
     * @return {number[]}
     */
    pivotArray(nums: number[], pivot: number): number[] {
        return nums.sort((a,b) => a -b);
    }
}
