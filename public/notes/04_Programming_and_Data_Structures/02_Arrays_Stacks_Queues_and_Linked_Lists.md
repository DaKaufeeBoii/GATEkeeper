# 🧱 Arrays, Stacks, Queues, and Linked Lists

**Syllabus:** Array addressing (row/column major), Stacks, Queues, Circular queues, Double-ended queues (Deque), Linked lists (singly, doubly, circular), Infix/Postfix/Prefix conversion and evaluation, Stack permutations.  
**GATE Weightage:** 2 – 4 Marks.

---

## 1. Array Address Calculation (Row vs Column Major)

Let array $A[L_1 \dots U_1][L_2 \dots U_2]$ have base address $B$, element size $w$ bytes, dimensions $M = U_1 - L_1 + 1$ (rows) and $N = U_2 - L_2 + 1$ (columns):

* **Row-Major Order (C style - stored row by row):**
  $$\text{Address}(A[i][j]) = B + [ (i - L_1) \cdot N + (j - L_2) ] \times w$$
* **Column-Major Order (FORTRAN style - stored column by column):**
  $$\text{Address}(A[i][j]) = B + [ (j - L_2) \cdot M + (i - L_1) ] \times w$$

---

## 2. Stacks & Stack Permutations

* **Stack Operations:** `push(x)` and `pop()` both $O(1)$. LIFO (Last-In-First-Out).
* **Number of Valid Stack Permutations:**
  Given an input sequence of $n$ elements pushed in order, the number of distinct valid output sequences generated via push and pop operations is given by the **$n$-th Catalan Number $C_n$**:
  $$C_n = \frac{1}{n+1} \binom{2n}{n} = \frac{(2n)!}{(n+1)! \, n!}$$
  * $C_1 = 1, C_2 = 2, C_3 = 5, C_4 = 14, C_5 = 42$.
* **Invalid Permutation Check:** An output permutation is invalid if and only if it contains a "312" pattern (a smaller element is popped before an intermediate element when an even larger element was pushed).

### Expression Conversions & Evaluation
* **Infix to Postfix Algorithm:** Uses an **operator stack**.
  * Operand $\to$ Append directly to output.
  * Operator $\to$ Pop operators with $\ge$ precedence from stack and append to output, then push current operator.
  * Left parenthesis `(` $\to$ Push to stack.
  * Right parenthesis `)` $\to$ Pop and append all operators until matching `(` is popped.
* **Evaluating Postfix Expression:** Uses an **operand stack**.
  * On encountering operator $\theta$, pop $b = \text{pop}()$, $a = \text{pop}()$, compute $a \, \theta \, b$, push result. *(Notice order: first popped is right operand!)*

---

## 3. Queues & Circular Queues

* **Linear Queue Limitation:** False overflow when rear reaches array capacity even if front has advanced.
* **Circular Queue Implementation (Array size $N$):**
  * `front` points to first element; `rear` points to last element.
  * **Enqueue:** `rear = (rear + 1) % N; queue[rear] = item;`
  * **Dequeue:** `item = queue[front]; front = (front + 1) % N;`
  * **Condition for Full:** `(rear + 1) % N == front` *(Keeps 1 slot empty to distinguish full from empty)*.
  * **Condition for Empty:** `front == rear`.

---

## 4. Linked Lists & Classic Algorithms

* **Cycle Detection (Floyd's Tortoise and Hare Algorithm):**
  * Advance `slow` by 1 node, `fast` by 2 nodes.
  * If `slow == fast`, a cycle exists.
  * To find the starting node of the cycle: Reset `slow` to head, advance both `slow` and `fast` by 1 node; they will collide at the cycle entry node.
* **Reversal of Singly Linked List ($O(n)$ time, $O(1)$ space):**
  ```c
  struct Node *prev = NULL, *curr = head, *next = NULL;
  while (curr != NULL) {
      next = curr->next;
      curr->next = prev;
      prev = curr;
      curr = next;
  }
  return prev; // New head
  ```

---

## 🔗 Curated Online Resources
* 📺 **Abdul Bari:** [Data Structures - Stacks, Queues, Linked Lists](https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Stacks & Queues](https://gateoverflow.in/questions/programming-and-ds/stacks)
* 📚 **Standard Book:** Tenenbaum, *Data Structures using C*, Chapters 2–4.
