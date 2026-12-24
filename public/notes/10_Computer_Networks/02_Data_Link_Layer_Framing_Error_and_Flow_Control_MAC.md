# 📡 Data Link Layer: Framing, Flow Control, and MAC

**Syllabus:** Framing, Bit stuffing, Byte stuffing, Error detection, Cyclic Redundancy Check (CRC), Sliding window flow control (Stop-and-Wait, Go-Back-N, Selective Repeat), Efficiency, Medium Access Control (MAC), Pure ALOHA, Slotted ALOHA, CSMA/CD, Minimum frame length, Exponential backoff.  
**GATE Weightage:** 2 – 4 Marks (Guaranteed High-Yield Numerical Area).

---

## 1. Framing: Byte & Bit Stuffing

* **Bit Stuffing (HDLC Flag `01111110`):**
  * Whenever the sender encounters **five consecutive 1s** in the user data stream, it automatically stuffs a **`0`** immediately after the 5th 1 (`011111` $\to$ `0111110`).
  * The receiver strips out any `0` appearing after five consecutive 1s.

---

## 2. Sliding Window Protocols Comparison

Let $T_t = \frac{L}{B}$ (Transmission delay), $T_p$ (Propagation delay), and parameter $a = \frac{T_p}{T_t}$. Round Trip Time $\text{RTT} = 2 T_p$.

| Feature | Stop-and-Wait | Go-Back-N (GBN) | Selective Repeat (SR) |
| :--- | :---: | :---: | :---: |
| **Sender Window Size ($W_S$)** | $1$ | **$N$** | **$N$** |
| **Receiver Window Size ($W_R$)**| $1$ | **$1$** | **$N$** |
| **Minimum Sequence Numbers** | $2$ (Bits: $1$) | **$N + 1$** (Bits: $\lceil \log_2(N+1) \rceil$) | **$2N$** (Bits: $\lceil \log_2(2N) \rceil$) |
| **Efficiency ($\eta$)** | $\frac{1}{1 + 2a}$ | $\min\left(1, \; \frac{N}{1 + 2a}\right)$ | $\min\left(1, \; \frac{N}{1 + 2a}\right)$ |
| **Optimal Window for 100% Efficiency**| - | $N = 1 + 2a$ | $N = 1 + 2a$ |
| **Out-of-Order Packets** | Discarded | Discarded | **Buffered in Receiver Queue** |
| **Retransmissions on Error** | Single frame | Retransmits entire window of $N$ frames | **Retransmits only the corrupted frame** |

---

## 3. Medium Access Control (MAC) Protocols

### Pure ALOHA vs Slotted ALOHA
Let $G$ = Average number of frame generation attempts per frame transmission time:
* **Pure ALOHA Throughput:**
  $$S = G \cdot e^{-2G} \implies S_{\max} = \frac{1}{2e} \approx 18.4\% \quad (\text{at } G = 0.5)$$
* **Slotted ALOHA Throughput:**
  $$S = G \cdot e^{-G} \implies S_{\max} = \frac{1}{e} \approx 36.8\% \quad (\text{at } G = 1)$$

### CSMA/CD (Carrier Sense Multiple Access with Collision Detection)
To guarantee that a sender detects any collision before it finishes transmitting its frame:
$$\text{Transmission Time } (T_t) \ge 2 \times \text{Propagation Time } (T_p)$$
$$\frac{L_{\min}}{\text{Bandwidth } B} \ge 2 \times \frac{d}{v} \implies L_{\min} \ge 2 \times T_p \times B$$

* **Binary Exponential Backoff Algorithm:**
  * After $k$-th collision, sender chooses random wait time $R \in [0, 2^{\min(k, 10)} - 1]$ slots.
  * After $16$ consecutive collisions, the frame is aborted (Transmission failure).

---

## 🔗 Curated Online Resources
* 📺 **Ravindrababu Ravula:** [Flow Control & Sliding Window Protocols](https://www.youtube.com/results?search_query=ravindrababu+ravula+sliding+window)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Flow Control](https://gateoverflow.in/questions/computer-networks/data-link-layer)
* 📚 **Standard Book:** Kurose & Ross, *Computer Networking: A Top-Down Approach*, Chapter 6.
