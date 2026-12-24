# 🌳 Trees and Binary Search Trees (BST)

**Syllabus:** Binary trees, strictly binary trees, complete/full binary trees, tree traversals (inorder, preorder, postorder, level order), unique reconstruction of trees, binary search trees (BST), BST operations, AVL trees, rotations.  
**GATE Weightage:** 3 – 5 Marks (Guaranteed High-Yield Area).

---

## 1. Binary Tree Properties & Variations

Let a binary tree have $n$ nodes and height $h$ (where root is at height 0):
* Minimum height for $n$ nodes: $h_{\min} = \lceil \log_2(n + 1) \rceil - 1$.
* Maximum height for $n$ nodes (degenerate / skewed tree): $h_{\max} = n - 1$.
* **Leaf vs Internal Nodes Theorem:**
  In any binary tree where every node has either 0 or 2 children (Strictly Binary Tree):
  $$L = I + 1$$
  *(Number of leaf nodes $L$ is exactly 1 more than internal nodes with 2 children $I$)*.
* **Catalan Trees:** Number of structurally unique binary trees with $n$ unlabeled nodes:
  $$T(n) = C_n = \frac{1}{n+1} \binom{2n}{n}$$
  * If the nodes are **labeled**, total trees $= C_n \times n!$.

---

## 2. Tree Traversals & Reconstruction

* **Preorder (NLR):** Root $\to$ Left subtree $\to$ Right subtree.
* **Inorder (LNR):** Left subtree $\to$ Root $\to$ Right subtree.
* **Postorder (LRN):** Left subtree $\to$ Right subtree $\to$ Root.
* **Level-Order (BFS):** Traverse level by level from left to right (uses a Queue).

### Unique Reconstruction Criterion
* **To uniquely reconstruct a binary tree, you MUST have:**
  $$\text{Inorder} + \text{Preorder} \quad \text{OR} \quad \text{Inorder} + \text{Postorder} \quad \text{OR} \quad \text{Inorder} + \text{Level-order}$$
* *(Preorder + Postorder does NOT guarantee unique reconstruction unless the tree is known to be strictly binary!)*

---

## 3. Binary Search Tree (BST)

**BST Invariant:** For every node $X$:
$$\text{All keys in Left Subtree} < \text{Key}(X) < \text{All keys in Right Subtree}$$
* **Cardinal Property:** An **Inorder traversal of a BST yields keys in strictly ascending sorted order**.
* **Searching, Insertion, Deletion Complexity:**
  * Average case (Balanced): $O(\log n)$
  * Worst case (Skewed): $O(n)$
* **Deletion in BST:**
  * Node with 0 children $\to$ Delete directly.
  * Node with 1 child $\to$ Replace node with its child.
  * Node with 2 children $\to$ Replace with either **Inorder Predecessor** (max of left subtree) or **Inorder Successor** (min of right subtree), then delete that predecessor/successor node.

---

## 4. AVL Trees (Self-Balancing BST)

An AVL tree is a BST where the **Balance Factor (BF)** of every node is $-1, 0, \text{ or } +1$:
$$\text{BF}(\text{Node}) = \text{Height}(\text{Left Subtree}) - \text{Height}(\text{Right Subtree})$$

### Rotations for Rebalancing (Performed on the lowest unbalanced ancestor)
1. **LL Rotation (Single Right Rotation):** Insertion into left subtree of left child.
2. **RR Rotation (Single Left Rotation):** Insertion into right subtree of right child.
3. **LR Rotation (Double: Left then Right):** Insertion into right subtree of left child.
4. **RL Rotation (Double: Right then Left):** Insertion into left subtree of right child.

### Minimum Nodes in an AVL Tree of Height $h$
$$N(h) = N(h - 1) + N(h - 2) + 1$$
With base cases $N(0) = 1, N(1) = 2, N(2) = 4, N(3) = 7, N(4) = 12$.
* Maximum height of an AVL tree with $n$ nodes: $h \approx 1.44 \log_2 n$.

---

## 🔗 Curated Online Resources
* 📺 **Abdul Bari:** [Binary Trees, BST & AVL Trees](https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Binary Trees & BST](https://gateoverflow.in/questions/programming-and-ds/trees)
* 📚 **Standard Book:** CLRS, *Introduction to Algorithms*, Chapters 12 & 13.
