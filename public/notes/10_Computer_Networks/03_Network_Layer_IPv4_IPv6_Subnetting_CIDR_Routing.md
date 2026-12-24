# 📡 Network Layer: IPv4, Subnetting, CIDR, and Routing

**Syllabus:** IPv4 header format, Fragmentation and reassembly, Classful IP addressing, Subnetting, Classless Inter-Domain Routing (CIDR), Longest Prefix Match, Routing algorithms (Distance Vector, Link State), Count-to-infinity problem, ARP, ICMP, IPv6.  
**GATE Weightage:** 2 – 4 Marks (Guaranteed High-Yield Numerical Area).

---

## 1. IPv4 Header Fields & Fragmentation

```
 0                   1                   2                   3
 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|Version|  IHL  |Type of Service|          Total Length         |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|         Identification        |Flags|     Fragment Offset     |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|  Time to Live |    Protocol   |        Header Checksum        |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                       Source IP Address                       |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
|                    Destination IP Address                     |
+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+-+
```

* **Internet Header Length (IHL - 4 bits):** Scaled by **factor of 4 bytes**. Range: $5 \text{ to } 15 \implies 20 \text{ to } 60$ bytes. Minimum header $= 20$ bytes.
* **Total Length (16 bits):** Entire datagram length (Header $+$ Payload) in bytes. Max $= 65,535$ bytes.
* **Flags (3 bits):**
  * Bit 0: Reserved (Must be 0).
  * Bit 1: **DF (Don't Fragment)**. If $1$, packet cannot be fragmented (discarded if $>$ MTU).
  * Bit 2: **MF (More Fragments)**. If $1$, more fragments follow; if $0$, this is the last fragment.
* **Fragment Offset (13 bits):** Measured in **units of 8 bytes**.
  $$\text{Fragment Offset} = \frac{\text{First Data Byte Number in Fragment}}{8}$$
  *(Data payload in every fragment except the last must be a multiple of 8 bytes!)*

---

## 2. Subnetting & CIDR (Classless Inter-Domain Routing)

* **Prefix Notation:** `a.b.c.d/n` where $n$ is the prefix length (number of contiguous 1s in the subnet mask).
* **Usable Host Addresses:**
  $$\text{Usable Hosts} = 2^{32 - n} - 2$$
  *(Excludes Network ID where all host bits are 0, and Directed Broadcast Address where all host bits are 1)*.

### Longest Prefix Match Rule
When a router receives a packet, it compares destination IP with routing table entries using bitwise AND with each subnet mask. If multiple table entries match:
> **The router forwards the packet to the route with the LONGEST prefix (highest $n$ / most specific subnet)!**

---

## 3. Routing Algorithms: Distance Vector vs Link State

| Feature | Distance Vector Routing (DVR) | Link State Routing (LSR) |
| :--- | :--- | :--- |
| **Algorithm** | Distributed **Bellman-Ford Algorithm** | Global **Dijkstra's Algorithm** |
| **Knowledge** | Knows only distance to immediate neighbors ("rumor routing"). | Every node has the complete topology map of the entire network. |
| **Exchange Scope**| Sends entire routing table to **immediate neighbors only**. | Floods link state advertisements (LSA) to **all nodes in the network**. |
| **Convergence** | Slower; vulnerable to **Count-to-Infinity problem**. | Fast convergence; zero count-to-infinity loops. |
| **Loop Mitigation**| Split Horizon, Poison Reverse, Holddown timers. | Sequence numbers and aging in LSAs. |
| **Standard Protocol**| RIP (Routing Information Protocol) | OSPF (Open Shortest Path First) |

---

## 🔗 Curated Online Resources
* 📺 **Amit Khurana:** [IPv4 Subnetting & CIDR Masterclass](https://www.youtube.com/playlist?list=PLC36xJ_K49bk8hWd6h85_m6bI7Jg25Dhr)
* 📖 **Gate Overflow Topic Tag:** [Gate Overflow IP Addressing](https://gateoverflow.in/questions/computer-networks/ip-addressing)
* 📚 **Standard Book:** Kurose & Ross, *Computer Networking: A Top-Down Approach*, Chapters 4 & 5.
