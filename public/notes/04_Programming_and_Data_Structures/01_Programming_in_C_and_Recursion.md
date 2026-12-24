# 💻 Programming in C and Recursion

**Syllabus:** Programming in C, operators, operator precedence and associativity, evaluation order, sequence points, control structures, pointers, arrays, pointer arithmetic, function pointers, parameter passing, storage classes, recursion, stack frame tracing.  
**GATE Weightage:** 3 – 5 Marks (Guaranteed High-Yield Code Tracing Questions).

---

## 1. Operator Precedence & Evaluation Rules

### Precedence Hierarchy (Highest to Lowest)
1. Postfix operators: `()`, `[]`, `->`, `.`, `++`, `--` *(Left to Right)*
2. Unary operators: `!`, `~`, `++`, `--`, `+`, `-`, `*` (dereference), `&` (address-of), `sizeof` *(Right to Left)*
3. Multiplicative: `*`, `/`, `%` *(Left to Right)*
4. Additive: `+`, `-` *(Left to Right)*
5. Bitwise shifts: `<<`, `>>` *(Left to Right)*
6. Relational: `<`, `<=`, `>`, `>=` *(Left to Right)*
7. Equality: `==`, `!=` *(Left to Right)*
8. Bitwise: `&` then `^` then `|` *(Left to Right)*
9. Logical AND: `&&` *(Short-circuit, Left to Right)*
10. Logical OR: `||` *(Short-circuit, Left to Right)*
11. Conditional (Ternary): `? :` *(Right to Left)*
12. Assignment: `=`, `+=`, `-=`, etc. *(Right to Left)*
13. Comma operator: `,` *(Lowest precedence, Left to Right, yields rightmost value)*

> [!WARNING]
> **Short-Circuit Evaluation Trap:**
> In `(expr1 && expr2)`, if `expr1` evaluates to 0 (False), `expr2` is **NEVER executed**.
> In `(expr1 || expr2)`, if `expr1` evaluates to non-zero (True), `expr2` is **NEVER executed**.

---

## 2. Storage Classes & Scope

| Storage Class | Keyword | Storage | Default Value | Scope | Lifetime |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Automatic** | `auto` | Stack | Garbage | Local to block | Until block exits |
| **Static** | `static` | Data Segment (BSS) | 0 | Local to block / file | Entire program execution |
| **External** | `extern` | Data Segment | 0 | Global across files | Entire program execution |
| **Register** | `register` | CPU Register / Stack | Garbage | Local to block | Until block exits |

* **Static Variable in Recursion:** Initialized **only once** at compile/load time. Subsequent function invocations retain the modified value across recursive calls!

---

## 3. Pointers & Pointer Arithmetic

Let `int arr[5] = {10, 20, 30, 40, 50};` on a 32-bit machine where `sizeof(int) = 4`:
* `arr` decays to pointer to first element `&arr[0]`.
* `arr + 1` increments address by `1 * sizeof(int) = +4` bytes.
* `&arr` is a pointer to the **entire array of 5 ints** (`int (*)[5]`).
* `&arr + 1` increments address by `5 * sizeof(int) = +20` bytes!
* **Equivalences:**
  $$arr[i] \equiv *(arr + i) \equiv *(i + arr) \equiv i[arr]$$
  $$arr[i][j] \equiv *(*(arr + i) + j)$$

### Function Pointers & Strings
* `int (*fp)(int, int);` $\implies$ Pointer to a function taking two ints and returning int.
* String literal `"GATE"` resides in read-only memory: modifying `char *p = "GATE"; p[0] = 'H';` causes Segmentation Fault / Undefined Behavior.

---

## 4. Recursion Tracing Strategy

To trace recursive C code without mistakes:
1. **Draw the Activation Tree (Recursion Tree):**
   * Branch down for each recursive call.
   * Label incoming parameters and local stack variables.
2. **Post-order vs Pre-order Execution:**
   * Statements *before* recursive call execute on the **way down**.
   * Statements *after* recursive call execute on the **way up (backtracking)**.
3. **Tail Recursion:** If the recursive call is the very last operation executed before return, the stack frame can be reused ($O(1)$ auxiliary stack space).

---

## 🔗 Curated Online Resources
* 📺 **GO Classes:** [C Programming & Recursion by Sachin Mittal](https://www.youtube.com/playlist?list=PLIPZWVv6tLGYe2N4G6n75T90-7F8gX5eN)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow C Programming PYQs](https://gateoverflow.in/questions/programming-and-ds/c-programming)
* 📚 **Standard Book:** Kernighan & Ritchie, *The C Programming Language (2nd Ed)*.
