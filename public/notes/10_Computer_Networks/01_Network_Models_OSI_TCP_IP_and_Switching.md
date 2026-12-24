# 🌐 Network Models and Switching Techniques

**Syllabus:** Concept of layering, OSI reference model, TCP/IP protocol stack, Encapsulation, Packet switching vs Circuit switching, Virtual circuit switching, Network delay metrics (Transmission, Propagation, Queuing, Processing).  
**GATE Weightage:** 1 – 2 Marks.

---

## 1. The OSI vs TCP/IP Layer Stack

```
OSI 7-Layer Model:                      TCP/IP 5-Layer Model:
┌────────────────────────┐              ┌────────────────────────┐
│ 7. Application Layer   │              │ 5. Application Layer   │ (HTTP, DNS, SMTP, FTP)
├────────────────────────┤              ├────────────────────────┤
│ 6. Presentation Layer  │ (Syntax/Enc) │                        │
├────────────────────────┤              │                        │
│ 5. Session Layer       │ (Dialog/Sync)│                        │
├────────────────────────┤              ├────────────────────────┤
│ 4. Transport Layer     │ (End-to-End) │ 4. Transport Layer     │ (TCP, UDP, Sockets)
├────────────────────────┤              ├────────────────────────┤
│ 3. Network Layer       │ (Host-Host)  │ 3. Network Layer       │ (IP, ICMP, Routing)
├────────────────────────┤              ├────────────────────────┤
│ 2. Data Link Layer     │ (Hop-to-Hop) │ 2. Data Link Layer     │ (Ethernet, MAC, PPP)
├────────────────────────┤              ├────────────────────────┤
│ 1. Physical Layer      │ (Raw Bits)   │ 1. Physical Layer      │ (Signals, Cables)
└────────────────────────┘              └────────────────────────┘
```

* **Encapsulation Units:**
  * Application: Message / Data.
  * Transport: **Segment** (TCP) / Datagram (UDP).
  * Network: **Packet** / Datagram.
  * Data Link: **Frame**.
  * Physical: **Bits**.

---

## 2. Four Sources of Packet Delay

$$\text{Total Nodal Delay } D_{\text{nodal}} = d_{\text{proc}} + d_{\text{queue}} + d_{\text{trans}} + d_{\text{prop}}$$

1. **Processing Delay ($d_{\text{proc}}$):** Time to inspect packet header, verify checksums, and determine output link (microseconds).
2. **Queuing Delay ($d_{\text{queue}}$):** Time packet waits in queue for link transmission (depends on network congestion).
3. **Transmission Delay ($d_{\text{trans}}$ or $T_t$):** Time required to push all packet bits onto the physical transmission medium:
   $$T_t = \frac{L}{B} = \frac{\text{Packet Length (bits)}}{\text{Bandwidth / Link Rate (bps)}}$$
4. **Propagation Delay ($d_{\text{prop}}$ or $T_p$):** Time taken for a bit to physically travel across the medium from source to destination:
   $$T_p = \frac{d}{v} = \frac{\text{Distance (meters)}}{\text{Propagation Speed of Light in Medium } (\approx 2 \times 10^8 \text{ m/s})}$$

---

## 3. Circuit Switching vs Packet Switching

* **Circuit Switching:** Dedicated end-to-end physical circuit established before communication begins (e.g., traditional telephone network).
  * Call setup phase required. Zero queuing delay. Bandwidth is reserved (wasted during idle periods).
* **Packet Switching:** Packets dynamically routed across shared links independently using store-and-forward.
  * No setup phase. High link utilization via statistical multiplexing. Vulnerable to queuing delay and packet loss under congestion.
  * **Datagram Approach:** Each packet routed independently; packets may arrive out-of-order.
  * **Virtual Circuit (VC) Approach:** Logical path established beforehand; packets follow the same path in-order with VC identifiers.

---

## 🔗 Curated Online Resources
* 📺 **Ravindrababu Ravula / Gate Smashers:** [Network Models & Switching](https://www.youtube.com/playlist?list=PLBlnK6fEyqRgMCUAG0XRw78UA8qnv6jEx)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow Network Models](https://gateoverflow.in/questions/computer-networks/network-models)
* 📚 **Standard Book:** Kurose & Ross, *Computer Networking: A Top-Down Approach*, Chapter 1.
