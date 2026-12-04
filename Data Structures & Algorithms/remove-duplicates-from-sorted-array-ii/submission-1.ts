class Solution {
  /**
   * @param {number[]} nums
   * @return {number}
   */
  removeDuplicates(nums: number[]): number {
    let i = 0;
    let j = 0;

    while (j < nums.length) {
      let count = 1;

      while (j + 1 < nums.length && nums[j] === nums[j + 1]) {
        count++;
        j++;
      }

      const min = Math.min(2, count);

      for (let l = 0; l < min; l++) {
        nums[i] = nums[j];
        i++;
      }

      j++;
    }

    return i;
  }
}