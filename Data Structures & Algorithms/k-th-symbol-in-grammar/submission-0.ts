class Solution {
  /**
   * @param {number} n
   * @param {number} k
   * @return {number}
   */
  kthGrammar(n: number, k: number): number {
    // 0
    // 01
    // 0110
    // 01101001
    // 0110100110010110

    let r = "0";
    let i = 0;

    while (i < n - 1) {
      const res = [];
      for (const ch of r) {
        const newChar = ch === "0" ? "01" : "10";
        res.push(newChar);
      }
      r = res.join("");
      i++;
    }

    return Number(r[k - 1]);
  }
}