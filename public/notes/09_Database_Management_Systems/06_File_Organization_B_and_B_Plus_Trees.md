# 🌲 File Organization, B-Trees, and B+ Trees

**Syllabus:** File organization, Primary vs Secondary storage, Indexing (Dense vs Sparse, Primary, Clustering, Secondary), Multi-level indexing, B-Trees, B+ Trees, Order calculation, Maximum/minimum keys, Search and update operations.  
**GATE Weightage:** 2 – 3 Marks (Guaranteed High-Yield Numerical Area).

---

## 1. Indexing Structures Comparison

* **Primary Index:** Created on an ordered file of records on the **Primary Key** (Ordered + Key). Always **Sparse**.
* **Clustering Index:** Created on an ordered file on a **Non-Key ordered field** (Ordered + Non-Key). Typically sparse (one entry per distinct cluster value).
* **Secondary Index:** Created on an unordered field (or non-ordering key). Always **Dense** (one index entry for every record in data file).

---

## 2. B-Tree vs B+ Tree Structural Differences

| Feature | B-Tree | B+ Tree |
| :--- | :--- | :--- |
| **Data Pointer Location** | Stored in **both internal nodes and leaf nodes** along with search keys. | Stored **ONLY in leaf nodes**. Internal nodes contain only search keys and block pointers. |
| **Search Key Duplication** | Keys appear exactly once in the entire tree. | Keys are replicated: all keys appear in the leaves; internal nodes duplicate keys for routing. |
| **Leaf Node Structure** | Independent leaf nodes. | Leaf nodes are linked contiguously as a **doubly linked list** (Fast sequential range queries!). |
| **Fan-Out (Order)** | Lower order (space taken by data pointers in internal nodes). | **Higher order** (Internal nodes fit far more routing keys per block). |

---

## 3. Order Calculation Formulas (High-Yield GATE Numericals)

Let:
* Block Size $= B$ bytes.
* Search Key Size $= K$ bytes.
* Record / Data Pointer Size $= R_p$ bytes.
* Block / Child Pointer Size $= P$ bytes.

### A. B-Tree Node Order ($m$)
An internal/leaf node of order $m$ contains at most $m$ block pointers and $(m - 1)$ key-record pointer pairs:
$$m \cdot P + (m - 1) \cdot (K + R_p) \le B$$

### B. B+ Tree Internal Node Order ($m$)
Contains at most $m$ block pointers and $(m - 1)$ search keys (NO record pointers!):
$$m \cdot P + (m - 1) \cdot K \le B$$

### C. B+ Tree Leaf Node Order ($p_{\text{leaf}}$)
Contains key-record pointer pairs plus 1 pointer to next leaf block:
$$p_{\text{leaf}} \cdot (K + R_p) + P \le B$$

---

## 4. Minimum and Maximum Keys in B/B+ Trees

For a B-Tree / B+ Tree of order $m$ and height $h$ (where root is level 1):
* **Internal Nodes (except root):**
  * Min child pointers $= \lceil m/2 \rceil$, Min keys $= \lceil m/2 \rceil - 1$.
  * Max child pointers $= m$, Max keys $= m - 1$.
* **Root Node:**
  * Min child pointers $= 2$, Min keys $= 1$.
* **Maximum Keys in B+ Tree of Height $h$:**
  $$\text{Max Keys} = m^{h-1} \times p_{\text{leaf}}$$

---

## 🔗 Curated Online Resources
* 📺 **Abdul Bari:** [B-Trees and B+ Trees Complete Tutorial](https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow B-Trees](https://gateoverflow.in/questions/databases/b-trees)
* 📚 **Standard Book:** Silberschatz & Korth, *Database System Concepts*, Chapter 11.
