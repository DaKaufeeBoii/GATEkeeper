# 🚚 Transport Layer: TCP, UDP, Flow and Congestion Control

**Syllabus:** UDP datagram, TCP segment header, TCP 3-way handshake, connection release, TCP flow control (Advertised window), TCP congestion control (Slow start, Congestion avoidance, AIMD, Fast retransmit, Fast recovery), TCP Tahoe vs TCP Reno window tracing.  
**GATE Weightage:** 2 – 3 Marks (Guaranteed High-Yield Area).

---

## 1. TCP Header Architecture & Flags

```
 0                   1                   2                   3
 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|          Source Port          |       Destination Port        |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                        Sequence Number                        |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                    Acknowledgment Number                      |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|  Data |           |U|A|P|R|S|F|                               |
| Offset| Reserved  |R|C|S|S|Y|I|            Window Size        |
| (HLEN)|           |G|K|H|T|N|N|                               |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|           Checksum            |        Urgent Pointer         |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
```

* **Sequence Number (32 bits):** Byte stream number of the first data byte in this segment.
* **Acknowledgment Number (32 bits):** Cumulative ACK; indicates the **next expected byte number** from sender.
* **Data Offset (HLEN - 4 bits):** Header length in units of **4 bytes** (Minimum 20 bytes, max 60 bytes).
* **Control Flags:**
  * **SYN:** Synchronize sequence numbers (Used in connection establishment).
  * **ACK:** Acknowledgment field is valid.
  * **FIN:** No more data from sender (Connection teardown).
  * **RST:** Reset the connection abruptly.
  * **PSH:** Push data immediately to application without buffering.
  * **URG:** Urgent pointer field is valid.

---

## 2. TCP 3-Way Handshake & Connection Teardown

* **3-Way Handshake Connection Establishment:**
  1. Client $\to$ Server: `SYN = 1`, `seq = x` (Consumes 1 sequence number).
  2. Server $\to$ Client: `SYN = 1, ACK = 1`, `seq = y, ack = x + 1` (Consumes 1 sequence number).
  3. Client $\to$ Server: `ACK = 1`, `seq = x + 1, ack = y + 1`.
* **4-Way Connection Teardown:**
  1. Client $\to$ Server: `FIN = 1`, `seq = u`.
  2. Server $\to$ Client: `ACK = 1`, `ack = u + 1`.
  3. Server $\to$ Client: `FIN = 1`, `seq = v`.
  4. Client $\to$ Server: `ACK = 1`, `ack = v + 1` (Client enters `TIME_WAIT` for $2 \times \text{MSL}$ before closing).

---

## 3. TCP Congestion Control Mechanisms

Sender's effective transmission window is:
$$W = \min(\text{Congestion Window } [cwnd], \; \text{Receiver Advertised Window } [rwnd])$$

```
Congestion Window (MSS)
  │                                     / (Linear AIMD)
  │                      ssthresh ─────/
  │                         ┌─────────┘
  │                        / (Exponential Slow Start)
  │                       /
  │                      /
  │        Timeouts!    /
  │            ▼       /
  │  1 ───────► 1 ────┘
  └──────────────────────────────► Transmission Round (RTT)
```

### 1. Slow Start Phase ($cwnd < ssthresh$)
* Initial $cwnd = 1 \text{ MSS}$.
* For each ACK received, $cwnd$ increases by $1 \text{ MSS}$ $\implies$ **$cwnd$ doubles every RTT (Exponential growth)**.

### 2. Congestion Avoidance Phase ($cwnd \ge ssthresh$)
* **Additive Increase:** $cwnd$ increases by **$1 \text{ MSS}$ per RTT (Linear growth)**.

### 3. Handling Packet Loss
1. **Case A: Retransmission Timeout (Severe Congestion):**
   * New threshold: $ssthresh = \max\left(2, \; \lfloor \frac{cwnd}{2} \rfloor \right)$.
   * Reset window: $cwnd = 1 \text{ MSS}$.
   * Enter **Slow Start**.
2. **Case B: 3 Duplicate ACKs (Triple Duplicate ACK - Mild Congestion):**
   * **TCP Tahoe:**
     - $ssthresh = \lfloor cwnd / 2 \rfloor$.
     - $cwnd = 1 \text{ MSS}$ (Enters Slow Start).
   * **TCP Reno (Fast Recovery):**
     - $ssthresh = \lfloor cwnd / 2 \rfloor$.
     - $cwnd = ssthresh + 3 \text{ MSS}$ (Skips Slow Start; resumes Congestion Avoidance linearly!).

---

## 🔗 Curated Online Resources
* 📺 **Gate Smashers:** [TCP Congestion Control & 3-Way Handshake](https://www.youtube.com/playlist?list=PLBlnK6fEyqRgMCUAG0XRw78UA8qnv6jEx)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow TCP Congestion Control](https://gateoverflow.in/questions/computer-networks/transport-layer)
* 📚 **Standard Book:** Kurose & Ross, *Computer Networking: A Top-Down Approach*, Chapter 3.
