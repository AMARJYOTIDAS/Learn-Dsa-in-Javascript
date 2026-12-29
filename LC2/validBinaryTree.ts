interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

class Solution {
  isValidBST(root: TreeNode | null): boolean {
    const validate = (
      node: TreeNode | null,
      min: number,
      max: number,
    ): boolean => {
      if (node === null) {
        return true;
      }

      if (node.val <= min || node.val >= max) {
        return false;
      }

      const left = validate(node.left, min, node.val);

      const right = validate(node.right, node.val, max);

      return left && right;
    };

    return validate(root, -Infinity, Infinity);
  }
}

console.log(
  new Solution().isValidBST({
    val: 2,
    left: { val: 1, left: null, right: null },
    right: { val: 3, left: null, right: null },
  }),
); // Output: true
console.log(
  new Solution().isValidBST({
    val: 5,
    left: { val: 1, left: null, right: null },
    right: {
      val: 4,
      left: { val: 3, left: null, right: null },
      right: { val: 6, left: null, right: null },
    },
  }),
); // Output: false
console.log(
  new Solution().isValidBST({
    val: 10,
    left: { val: 5, left: null, right: null },
    right: {
      val: 15,
      left: { val: 6, left: null, right: null },
      right: { val: 20, left: null, right: null },
    },
  }),
); // Output: true
