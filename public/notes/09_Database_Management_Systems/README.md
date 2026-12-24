# 🗄 Subject 09: Database Management Systems (DBMS)

**GATE Weightage:** ~7 – 9 Marks (Predictable, High-Yield Normalization & Transactions)  
**Standard Textbooks:**
* *Database System Concepts* – Silberschatz, Korth, Sudarshan
* *Fundamentals of Database Systems* – Elmasri & Navathe

---

## 🗺 Module Breakdown & Direct Links

1. [01_ER_Model_and_Relational_Model.md](file:///D:/Kaufee/padhai/GATE/notes/09_Database_Management_Systems/01_ER_Model_and_Relational_Model.md)
   * Entity types, Weak entity sets, Identifying relationships.
   * Cardinality ratios (1:1, 1:N, M:N) and Participation constraints (Total vs Partial).
   * Converting ER diagrams to minimal relational tables rules.
   * Candidate keys, Super keys, Primary keys, Foreign keys, Referential integrity.

2. [02_Relational_Algebra_and_Tuple_Calculus.md](file:///D:/Kaufee/padhai/GATE/notes/09_Database_Management_Systems/02_Relational_Algebra_and_Tuple_Calculus.md)
   * Relational Algebra operators: Selection ($\sigma$), Projection ($\pi$), Cartesian Product ($\times$), Natural Join ($\bowtie$), Theta Join, Division ($\div$).
   * Tuple Relational Calculus (TRC) and Domain Relational Calculus (DRC).
   * Safe expressions, Relational Completeness, Expressive equivalence.

3. [03_SQL_DDL_DML_and_Advanced_Queries.md](file:///D:/Kaufee/padhai/GATE/notes/09_Database_Management_Systems/03_SQL_DDL_DML_and_Advanced_Queries.md)
   * SQL DDL (`CREATE`, `ALTER`, `DROP`) vs DML (`SELECT`, `INSERT`, `UPDATE`, `DELETE`).
   * Nested queries, Subqueries with `IN`, `EXISTS`, `ALL`, `ANY`.
   * Correlated subqueries evaluation mechanics.
   * Aggregate functions (`COUNT`, `SUM`, `AVG`, `MAX`, `MIN`), `GROUP BY`, `HAVING` clause filtering.
   * Three-valued logic (`TRUE`, `FALSE`, `UNKNOWN`) and handling `NULL` values.

4. [04_Normalization_Functional_Dependencies_Normal_Forms.md](file:///D:/Kaufee/padhai/GATE/notes/09_Database_Management_Systems/04_Normalization_Functional_Dependencies_Normal_Forms.md)
   * Functional Dependencies (FD), Armstrong's Axioms (Reflexivity, Augmentation, Transitivity).
   * Attribute Closure algorithm ($X^+$), Finding all Candidate Keys.
   * Canonical / Minimal Cover algorithm.
   * Normal Forms: 1NF, 2NF, 3NF, BCNF.
   * Lossless Join Decomposition test (Check if $R_1 \cap R_2 \to R_1$ or $R_1 \cap R_2 \to R_2$).
   * Dependency Preserving Decomposition test.

5. [05_Transactions_and_Concurrency_Control.md](file:///D:/Kaufee/padhai/GATE/notes/09_Database_Management_Systems/05_Transactions_and_Concurrency_Control.md)
   * ACID properties (Atomicity, Consistency, Isolation, Durability).
   * Schedules: Serial, Non-serial, Conflict Serializable (Precedence graph topological sort), View Serializable.
   * Recoverable Schedules, Cascading Rollback, Cascadeless Schedules, Strict Schedules.
   * Concurrency Control Protocols: Two-Phase Locking (2PL), Strict 2PL, Rigorous 2PL, Timestamp Ordering Protocol, Thomas' Write Rule.

6. [06_File_Organization_B_and_B_Plus_Trees.md](file:///D:/Kaufee/padhai/GATE/notes/09_Database_Management_Systems/06_File_Organization_B_and_B_Plus_Trees.md)
   * Primary, Clustering, and Secondary Indexes (Dense vs Sparse).
   * B-Tree structure, Node order formulas, Maximum and minimum keys/pointers.
   * B+ Tree structure, Internal node vs Leaf node formulas, Range query efficiency.
   * Height, disk block accesses, and capacity calculations.
