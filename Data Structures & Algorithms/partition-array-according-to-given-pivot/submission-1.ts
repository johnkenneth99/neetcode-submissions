class Solution {
  /**
   * @param {number[]} nums
   * @param {number} pivot
   * @return {number[]}
   */
  pivotArray(nums: number[], pivot: number): number[] {
    const l = [];
    const r = [];
    const p = [];

    let i = 0;

    while (i < nums.length) {
      if (nums[i] < pivot) {
        l.push(nums[i]);
      } else if (nums[i] > pivot) {
        r.push(nums[i]);
      } else {
        p.push(nums[i]);
      }

      i++;
    }

    return [...l, ...p, ...r];
  }
}