# ⏱ Asymptotic Analysis and Recurrence Relations

**Syllabus:** Asymptotic worst, average, and best-case analysis, Big-O, Big-Omega, Big-Theta, Little-o, Little-omega notations, limit tests, Master Theorem, Substitution method, Recursion tree method.  
**GATE Weightage:** 2 – 3 Marks.

---

## 1. Asymptotic Notations Definitions

| Notation | Formal Definition | Intuitive Meaning | Limit Condition ($L = \lim_{n \to \infty} \frac{f(n)}{g(n)}$) |
| :---: | :--- | :--- | :---: |
| **$f(n) = O(g(n))$** | $\exists c > 0, n_0 > 0 : 0 \le f(n) \le c \cdot g(n) \; \forall n \ge n_0$ | Upper Bound ($\le$) | $L < \infty$ ($0$ or constant) |
| **$f(n) = \Omega(g(n))$** | $\exists c > 0, n_0 > 0 : 0 \le c \cdot g(n) \le f(n) \; \forall n \ge n_0$ | Lower Bound ($\ge$) | $L > 0$ (constant or $\infty$) |
| **$f(n) = \Theta(g(n))$** | $\exists c_1, c_2, n_0 > 0 : c_1 g(n) \le f(n) \le c_2 g(n) \; \forall n \ge n_0$ | Tight Bound ($=$) | $0 < L < \infty$ (Non-zero constant) |
| **$f(n) = o(g(n))$** | $\forall c > 0, \exists n_0 : 0 \le f(n) < c \cdot g(n) \; \forall n \ge n_0$ | Strict Upper Bound ($<$) | $L = 0$ |
| **$f(n) = \omega(g(n))$**| $\forall c > 0, \exists n_0 : 0 \le c \cdot g(n) < f(n) \; \forall n \ge n_0$ | Strict Lower Bound ($>$) | $L = \infty$ |

### Standard Asymptotic Growth Hierarchy
$$1 < \log \log n < \log n < (\log n)^k < \sqrt{n} < n < n \log n < n^2 < n^k < 2^n < 3^n < n! < n^n$$

---

## 2. Master Theorem for Divide-and-Conquer

For recurrences of the form:
$$T(n) = a T\left(\frac{n}{b}\right) + f(n) \quad (a \ge 1, b > 1)$$

Let the critical exponent be $c = \log_b a$. Compare $f(n)$ with $n^c$:
1. **Case 1 ($n^c$ dominates polynomially):**
   If $f(n) = O(n^{c - \epsilon})$ for some constant $\epsilon > 0$:
   $$T(n) = \Theta(n^{\log_b a})$$
2. **Case 2 ($f(n)$ matches $n^c$ up to logarithmic factors):**
   If $f(n) = \Theta(n^c \log^k n)$ for $k \ge 0$:
   $$T(n) = \Theta(n^{\log_b a} \log^{k+1} n)$$
   *(If $k = -1$: $T(n) = \Theta(n^{\log_b a} \log \log n)$)*.
3. **Case 3 ($f(n)$ dominates polynomially):**
   If $f(n) = \Omega(n^{c + \epsilon})$ for some $\epsilon > 0$, AND regularity condition holds ($a f(n/b) \le d f(n)$ for some $d < 1$):
   $$T(n) = \Theta(f(n))$$

> [!CAUTION]
> **Master Theorem Non-Applicability Pitfalls:**
> - $T(n) = 2T(n/2) + n \log n$: Case 2 with $k=1 \implies \Theta(n \log^2 n)$.
> - $T(n) = 2T(n/2) + \frac{n}{\log n}$: $f(n) = n \log^{-1} n \implies \Theta(n \log \log n)$.
> - $T(n) = 2^n T(n/2) + n^n$: Cannot apply Master Theorem because $a = 2^n$ is NOT a constant!

---

## 🔗 Curated Online Resources
* 📺 **Abdul Bari:** [Master Theorem & Asymptotic Notations](https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Asymptotic Analysis](https://gateoverflow.in/questions/algorithms/asymptotic-analysis)
* 📚 **Standard Book:** CLRS, *Introduction to Algorithms*, Chapters 3 & 4.
