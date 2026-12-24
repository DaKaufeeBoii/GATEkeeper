# ⚡ Ultimate GATE CS/IT Master Formula & Cheat Sheet

A comprehensive, cross-subject formula compendium designed for rapid revision, last-minute active recall, and zero-error numerical problem solving.

---

## 1. Discrete Mathematics & Graph Theory

### Graph Theory
* **Handshaking Lemma**:
  $$\sum_{v \in V} \deg(v) = 2|E|$$
  * *Immediate Consequence*: The number of vertices of odd degree in any graph is always **EVEN**.
* **Euler's Formula for Connected Planar Graphs**:
  $$|V| - |E| + |R| = 2$$
  *(where $R$ is the number of regions, including the unbounded exterior region)*
* **Planar Graph Edge Bounds**:
  * For any simple connected planar graph with $|V| \ge 3$:
    $$|E| \le 3|V| - 6$$
  * If the graph is **triangle-free** (e.g., bipartite graph, girth $\ge 4$):
    $$|E| \le 2|V| - 4$$
* **Trees & Spanning Trees**:
  * Any tree with $n$ vertices has exactly $n - 1$ edges.
  * **Cayley's Formula**: The number of labeled trees on $n$ vertices is $n^{n-2}$.
  * Number of spanning trees in complete bipartite graph $K_{m,n}$ is $m^{n-1} \cdot n^{m-1}$.
* **Degrees in Complete Graph $K_n$ and Complete Bipartite $K_{m,n}$**:
  * $K_n$: $|E| = \frac{n(n-1)}{2}$, regular of degree $n - 1$.
  * $K_{m,n}$: $|E| = m \cdot n$, bipartite with vertex partition sizes $m$ and $n$.

### Relations & Set Partitions
On a set $A$ with $|A| = n$:
* Total Relations = $2^{n^2}$
* Reflexive Relations = $2^{n(n-1)}$
* Irreflexive Relations = $2^{n(n-1)}$
* Symmetric Relations = $2^{\frac{n(n+1)}{2}}$
* Reflexive and Symmetric = $2^{\frac{n(n-1)}{2}}$
* Antisymmetric Relations = $2^n \cdot 3^{\frac{n(n-1)}{2}}$
* Asymmetric Relations = $3^{\frac{n(n-1)}{2}}$
* Equivalence Relations = $\text{Bell Number } B(n)$, where $B(0)=1, B(1)=1, B(2)=2, B(3)=5, B(4)=15, B(5)=52$.

### Combinatorics & Recurrences
* **Pigeonhole Principle (Generalized)**: If $N$ items are put into $k$ boxes, at least one box contains $\lceil N/k \rceil$ items.
* **Derangements ($D_n$)**:
  $$D_n = n! \sum_{k=0}^{n} \frac{(-1)^k}{k!} \approx \left\lfloor \frac{n!}{e} + \frac{1}{2} \right\rfloor$$
  * Values: $D_1 = 0, D_2 = 1, D_3 = 2, D_4 = 9, D_5 = 44$.

---

## 2. Linear Algebra & Calculus

### Matrices & Eigenvalues
* **Trace and Determinant**:
  $$\text{Trace}(A) = \sum_{i=1}^n \lambda_i = \sum_{i=1}^n a_{ii}, \qquad \det(A) = \prod_{i=1}^n \lambda_i$$
* **Eigenvalue Shifts & Powers**:
  * Eigenvalues of $A^k$ are $\lambda_i^k$.
  * Eigenvalues of $A^{-1}$ are $1/\lambda_i$ (provided $\det(A) \ne 0$).
  * Eigenvalues of $A + cI$ are $\lambda_i + c$.
  * For orthogonal matrix $Q$: $\det(Q) = \pm 1$, and $|\lambda| = 1$.
* **System of Linear Equations $AX = B$**:
  * Let $[A|B]$ be the augmented matrix:
    * $\text{Rank}(A) < \text{Rank}([A|B]) \implies$ **Inconsistent (No solution)**.
    * $\text{Rank}(A) = \text{Rank}([A|B]) = n \implies$ **Unique solution**.
    * $\text{Rank}(A) = \text{Rank}([A|B]) < n \implies$ **Infinitely many solutions** with $(n - r)$ free variables.

### Probability & Statistics
* **Bayes' Theorem**:
  $$P(A_i|B) = \frac{P(B|A_i)P(A_i)}{\sum_{j=1}^k P(B|A_j)P(A_j)}$$
* **Standard Discrete & Continuous Distributions**:
  * **Binomial $(n, p)$**: Mean $= np$, Variance $= np(1-p)$.
  * **Poisson $(\lambda)$**: Mean $= \lambda$, Variance $= \lambda$.
  * **Uniform $(a, b)$**: Mean $= \frac{a+b}{2}$, Variance $= \frac{(b-a)^2}{12}$.
  * **Exponential $(\lambda)$**: Mean $= \frac{1}{\lambda}$, Variance $= \frac{1}{\lambda^2}$, CDF $F(x) = 1 - e^{-\lambda x}$.

---

## 3. Computer Organization and Architecture (COA)

### Pipelining
* **Ideal Speedup ($S$)**:
  $$S = \frac{\text{Time}_{\text{non-pipeline}}}{\text{Time}_{\text{pipeline}}} = \frac{n \cdot k \cdot \tau}{(k + n - 1) \cdot \tau} \xrightarrow{n \to \infty} k$$
* **Speedup with Pipeline Stalls**:
  $$\text{CPI}_{\text{avg}} = 1 + \text{Stall frequency} \times \text{Stall penalty cycles}$$
  $$\text{Speedup} = \frac{k}{\text{CPI}_{\text{avg}}} \times \frac{\tau_{\text{non-pipe}}}{\tau_{\text{pipe}}}$$
* **Throughput**:
  $$\text{Throughput} = \frac{n}{(k + n - 1) \cdot \tau}$$

### Memory Hierarchy & Cache
* **Effective Memory Access Time (EMAT)**:
  * *Hierarchical Cache*:
    $$\text{EMAT} = h_1 \cdot T_{c1} + (1 - h_1) [ T_{c1} + h_2 \cdot T_{c2} + (1 - h_2) T_{m} ]$$
  * *Simultaneous Access*:
    $$\text{EMAT} = h \cdot T_c + (1 - h) \cdot T_m$$
* **Cache Address Field Splitting**:
  * Main Memory $= 2^m$ bytes, Block Size $= 2^b$ bytes, Number of Lines $= 2^c$:
  * **Direct Mapped**:
    $$\text{Tag} = m - (c + b), \quad \text{Line Index} = c, \quad \text{Block Offset} = b$$
  * **$P$-way Set Associative** (Sets $= 2^s$, where Sets $= \text{Lines}/P$):
    $$\text{Tag} = m - (s + b), \quad \text{Set Index} = s, \quad \text{Block Offset} = b$$
  * **Fully Associative**:
    $$\text{Tag} = m - b, \quad \text{Block Offset} = b$$

---

## 4. Operating Systems

### Paging & Virtual Memory
* **Virtual Address Division**:
  * Virtual Address Space $= 2^v$ bytes, Page Size $= 2^p$ bytes:
    $$\text{Page Offset} = p \text{ bits}, \quad \text{Page Number} = (v - p) \text{ bits}$$
  * Number of Pages $= 2^{v-p}$.
  * Page Table Size $= (\text{Number of Pages}) \times (\text{Page Table Entry Size})$.
* **EMAT with TLB**:
  * Let $h = \text{TLB Hit Ratio}$, $t_{\text{tlb}} = \text{TLB Access Time}$, $m = \text{Main Memory Access Time}$, $k = \text{Levels of Paging}$:
    $$\text{EMAT} = h \cdot (t_{\text{tlb}} + m) + (1 - h) \cdot (t_{\text{tlb}} + (k + 1) \cdot m)$$
* **Disk Scheduling & Access Time**:
  $$\text{Total Disk Access Time} = \text{Seek Time} + \text{Rotational Latency} + \text{Transfer Time}$$
  $$\text{Average Rotational Latency} = \frac{1}{2 \times \text{RPM}} \times 60 \text{ seconds}$$

---

## 5. Theory of Computation & Compilers

### Chomsky Hierarchy & Grammars
$$\text{Regular (Type 3)} \subset \text{Deterministic CFL (DCFL)} \subset \text{CFL (Type 2)} \subset \text{CSL (Type 1)} \subset \text{Recursive (REC)} \subset \text{Recursively Enumerable (RE / Type 0)}$$

### Language Closure Properties Quick Matrix
| Operation | Regular | DCFL | CFL | CSL | Recursive | RE |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Union** | Yes | No | Yes | Yes | Yes | Yes |
| **Intersection** | Yes | No | No | Yes | Yes | Yes |
| **Complement** | Yes | Yes | No | Yes | Yes | No |
| **Concatenation** | Yes | No | Yes | Yes | Yes | Yes |
| **Kleene Star** | Yes | No | Yes | Yes | Yes | Yes |
| **Intersection with Regular** | Yes | Yes | Yes | Yes | Yes | Yes |

### Decidability Quick Reference
| Problem | Regular | CFL | DCFL | CSL | Undecidable Everywhere Else? |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Membership ($w \in L$)** | D | D | D | D | Undecidable for RE |
| **Emptiness ($L = \emptyset$)** | D | D | D | U | Undecidable for CSL, REC, RE |
| **Finiteness** | D | D | D | U | Undecidable for CSL, REC, RE |
| **Equivalence ($L_1 = L_2$)** | D | U | D | U | Undecidable for CFL, CSL, REC, RE |
| **Universality ($L = \Sigma^*$)** | D | U | U | U | Undecidable for CFL, CSL, REC, RE |
| **Ambiguity of Grammar** | - | U | - | - | Undecidable for CFG |

---

## 6. Databases (DBMS)

### Relational Normal Forms
* **1NF**: Atomic attribute values only (no repeating groups/multivalued attributes).
* **2NF**: In 1NF and **no partial dependencies** (every non-prime attribute is fully functionally dependent on every candidate key).
* **3NF**: In 2NF and **no transitive dependencies** (for every $X \to Y$, either $X$ is a superkey OR $Y$ is a prime attribute).
* **BCNF**: For every non-trivial $X \to Y$, $X$ must be a **superkey**.

### B-Tree / B+ Tree Order Calculations
Let Node Block Size $= B$, Search Key Size $= K$, Record/Data Pointer Size $= R_p$, Block Pointer Size $= P$:
* **B-Tree Internal/Leaf Node Order ($m$)**:
  $$m \cdot P + (m - 1) \cdot (K + R_p) \le B$$
* **B+ Tree Internal Node Order ($m$)**:
  $$m \cdot P + (m - 1) \cdot K \le B$$
* **B+ Tree Leaf Node Order ($p_{leaf}$)**:
  $$p_{\text{leaf}} \cdot (K + R_p) + P \le B$$

---

## 7. Computer Networks

### Sliding Window Protocols
* **Efficiency ($\eta$)**:
  $$\eta = \frac{N \times T_t}{T_t + 2T_p} = \frac{N}{1 + 2a}, \quad \text{where } a = \frac{T_p}{T_t} = \frac{\text{Propagation Delay}}{\text{Transmission Delay}}$$
* **Window Size Requirements**:
  * **Stop-and-Wait**: $W_S = 1, W_R = 1$ (Minimum sequence bits $= 1$).
  * **Go-Back-N**: $W_S = N, W_R = 1$ (Minimum sequence numbers $= N + 1$, bits $= \lceil \log_2(N + 1) \rceil$).
  * **Selective Repeat**: $W_S = N, W_R = N$ (Minimum sequence numbers $= 2N$, bits $= \lceil \log_2(2N) \rceil$).

### Subnetting & CIDR
* Network Host Capacity $= 2^{(32 - \text{Prefix Length})} - 2$ (subtracting Network ID and Directed Broadcast Address).
* Subnet Mask bit count $=$ Prefix length.
