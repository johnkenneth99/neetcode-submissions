class Solution {
  /**
   * @param {number[]} nums
   * @return {number}
   */
  removeDuplicates(nums: number[]): number {
    let i = 0;
    let j = 0;

    // At most twice
    // [1,1,1,2,2,3]
    while (j < nums.length) {
      // If position is 2 or more away means duplicate
      let curr = j;
      while (nums[j] === nums[j + 1]) {
        j++;
      }

      // Has 2 or more.
      if (j - curr !== 0) {
        let t = i + 2;
        while (i < t) {
          nums[i] = nums[j];
          i++;
        }
      } else {
        nums[i] = nums[j];
        i++;
      }

      j++;
    }

    console.log(nums);
    return i;
  }
}