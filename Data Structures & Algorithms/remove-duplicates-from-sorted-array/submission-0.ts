class Solution {
  /**
   * @param {number[]} nums
   * @return {number}
   */
  removeDuplicates(nums: number[]): number {
    let i = 0;
    let j = 0;

    while (j < nums.length) {
      // Already sorted in non-decreasing order.
      while (j + 1 < nums.length && nums[j] === nums[j + 1]) j++;

      nums[i] = nums[j];

      i++;
      j++;
    }

    return i;
  }
}