# 🔄 Transactions and Concurrency Control

**Syllabus:** ACID properties, Schedules, Serializability (Conflict and View serializability), Precedence graph, Recoverability, Cascading aborts, Cascadeless schedules, Strict schedules, Two-Phase Locking (2PL), Strict 2PL, Timestamp Ordering Protocol, Thomas' Write Rule.  
**GATE Weightage:** 2 – 4 Marks (Guaranteed High-Yield Area).

---

## 1. ACID Properties

* **Atomicity:** All operations of a transaction execute completely, or none do (Managed by Transaction Manager / Recovery log).
* **Consistency:** Transaction preserves database invariants from one consistent state to another (Application logic + Integrity constraints).
* **Isolation:** Concurrent transactions execute without mutual interference as if executing in isolation (Managed by Concurrency Control Manager).
* **Durability:** Once committed, updates persist even across system crashes (Managed by Recovery Manager / Write-Ahead Logging).

---

## 2. Serializability: Conflict vs View

A concurrent schedule $S$ is valid if it produces the same final database state as some serial schedule.

### Conflict Serializability
Two operations $I_i$ and $I_j$ on data item $Q$ are in **conflict** if:
1. They belong to **different transactions** ($i \ne j$).
2. At least one of them is a **WRITE** operation:
   * $R_i(Q), W_j(Q)$ (Read-Write conflict)
   * $W_i(Q), R_j(Q)$ (Write-Read conflict)
   * $W_i(Q), W_j(Q)$ (Write-Write conflict)

* **Precedence Graph (Serialization Graph) Test:**
  * Vertices: Transactions $T_1, T_2, \dots, T_n$.
  * Directed Edge $T_i \to T_j$: If $T_i$ executes a conflicting operation on item $Q$ *before* $T_j$ executes its conflicting operation on $Q$.
  * **Theorem:** A schedule $S$ is **Conflict Serializable $\iff$ its Precedence Graph has NO directed cycles**.
  * Equivalent serial order is obtained by **Topological Sort** of the DAG.

### View Serializability
Broader than conflict serializability:
$$\text{Conflict Serializable} \subset \text{View Serializable}$$
* If a schedule is Conflict Serializable, it is **guaranteed to be View Serializable**.
* If a schedule is NOT conflict serializable, it can still be view serializable $\iff$ the cycle involves **Blind Writes** (transactions writing without reading first).
* Checking View Serializability is **NP-Complete**.

---

## 3. Recoverability Hierarchy

```
    ┌───────────────────────────────────────────────┐
    │              Recoverable Schedules            │
    │   ┌───────────────────────────────────────┐   │
    │   │         Cascadeless Schedules         │   │
    │   │   ┌───────────────────────────────┐   │   │
    │   │   │        Strict Schedules       │   │   │
    │   │   │   ┌───────────────────────┐   │   │   │
    │   │   │   │    Serial Schedules   │   │   │   │
    │   │   │   └───────────────────────┘   │   │   │
    │   │   └───────────────────────────────┘   │   │
    │   └───────────────────────────────────────┘   │
    └───────────────────────────────────────────────┘
```

1. **Recoverable Schedule:** If $T_j$ reads data written by $T_i$, then $T_i$ must commit **before** $T_j$ commits ($C_i < C_j$).
2. **Cascadeless (Avoids Cascading Aborts):** If $T_j$ reads data written by $T_i$, then $T_i$ must commit **before** $T_j$ reads ($C_i < R_j$).
3. **Strict Schedule:** If $T_j$ reads OR writes data previously written by $T_i$, then $T_i$ must commit **before** $T_j$'s operation. (Easiest rollback: undo via before-image).

---

## 4. Concurrency Protocols: 2PL & Timestamping

* **Basic Two-Phase Locking (2PL):**
  * **Growing Phase:** Locks acquired, no locks released.
  * **Lock Point:** Point where the transaction holds all its locks.
  * **Shrinking Phase:** Locks released, no locks acquired.
  * *Guarantees:* **Conflict Serializability**.
  * *Vulnerabilities:* Deadlocks are possible; Cascading aborts possible.
* **Strict 2PL:** Holds all Exclusive (Write) locks until commit/abort. Guarantees **Conflict Serializability AND Cascadeless/Strict schedules**.
* **Rigorous 2PL:** Holds **all** Shared and Exclusive locks until commit/abort.
* **Thomas' Write Rule:** A modification of timestamp ordering that ignores outdated write requests ($TS(T) < W\text{-timestamp}(Q)$) instead of aborting, yielding schedules that are View Serializable but NOT conflict serializable.

---

## 🔗 Curated Online Resources
* 📺 **Amit Khurana:** [Transactions & Concurrency Control Series](https://www.youtube.com/playlist?list=PLC36xJ_K49bm8T7yFw_aFmR2t7f_xS5b8)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Transactions & Concurrency](https://gateoverflow.in/questions/databases/concurrency-control)
* 📚 **Standard Book:** Silberschatz & Korth, *Database System Concepts*, Chapters 14 & 15.
