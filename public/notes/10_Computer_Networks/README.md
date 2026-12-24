# 🌐 Subject 10: Computer Networks

**GATE Weightage:** ~7 – 9 Marks (Heavy Protocol & IP Subnetting Focus)  
**Standard Textbooks:**
* *Computer Networking: A Top-Down Approach* – Kurose & Ross
* *Computer Networks* – Andrew S. Tanenbaum & David J. Wetherall
* *Data Communications and Networking* – Behrouz A. Forouzan

---

## 🗺 Module Breakdown & Direct Links

1. [01_Network_Models_OSI_TCP_IP_and_Switching.md](file:///D:/Kaufee/padhai/GATE/notes/10_Computer_Networks/01_Network_Models_OSI_TCP_IP_and_Switching.md)
   * OSI 7-Layer model vs TCP/IP 4/5-Layer model.
   * Responsibilities and protocols at each layer, encapsulation/decapsulation.
   * Switching techniques: Circuit Switching vs Packet Switching (Datagram vs Virtual Circuit).
   * Transmission delay, Propagation delay, Queuing delay, Processing delay.

2. [02_Data_Link_Layer_Framing_Error_and_Flow_Control_MAC.md](file:///D:/Kaufee/padhai/GATE/notes/10_Computer_Networks/02_Data_Link_Layer_Framing_Error_and_Flow_Control_MAC.md)
   * Framing: Byte stuffing, Bit stuffing (HDLC 5 consecutive 1s rule).
   * Error detection: Parity check, Checksum, Cyclic Redundancy Check (CRC polynomial division).
   * Flow control: Stop-and-Wait, Go-Back-N, Selective Repeat (Efficiency, window size, sequence number formulas).
   * Medium Access Control (MAC): Pure ALOHA, Slotted ALOHA throughput formulas.
   * CSMA/CD: 1-persistent, Non-persistent, Minimum frame length formula ($L \ge 2 \times T_p \times B$), Exponential backoff algorithm.
   * Ethernet, Collision domain, Broadcast domain, Hubs, Switches, Routers.

3. [03_Network_Layer_IPv4_IPv6_Subnetting_CIDR_Routing.md](file:///D:/Kaufee/padhai/GATE/notes/10_Computer_Networks/03_Network_Layer_IPv4_IPv6_Subnetting_CIDR_Routing.md)
   * IPv4 datagram header fields (IHL, Total Length, TTL, Identification, Flags, Fragment Offset).
   * Fragmentation and reassembly calculations.
   * Classful IP addressing vs Classless Inter-Domain Routing (CIDR).
   * Subnet mask, Subnetting, Supernetting, Longest Prefix Match rule in routing tables.
   * Routing Algorithms: Distance Vector Routing (Bellman-Ford, Count-to-Infinity problem, Split Horizon) vs Link State Routing (Dijkstra, OSPF).
   * ARP, RARP, ICMP, IPv6 basics.

4. [04_Transport_Layer_TCP_UDP_Flow_and_Congestion_Control.md](file:///D:/Kaufee/padhai/GATE/notes/10_Computer_Networks/04_Transport_Layer_TCP_UDP_Flow_and_Congestion_Control.md)
   * UDP header and checksum.
   * TCP segment header (Sequence number, ACK number, Flags: SYN, FIN, RST, PSH, URG).
   * TCP 3-Way Handshake connection establishment and 4-way connection termination.
   * Flow control: Receiver Advertised Window (`rwnd`), Silly window syndrome.
   * Congestion control: Slow Start, Congestion Avoidance (AIMD), Fast Retransmit, Fast Recovery (TCP Tahoe vs TCP Reno window tracing).

5. [05_Application_Layer_Protocols_DNS_HTTP_SMTP_FTP.md](file:///D:/Kaufee/padhai/GATE/notes/10_Computer_Networks/05_Application_Layer_Protocols_DNS_HTTP_SMTP_FTP.md)
   * Domain Name System (DNS): Iterative vs Recursive resolution, Resource records.
   * HTTP: Non-persistent vs Persistent HTTP, HTTP 1.0 vs 1.1 vs 2.0, RTT calculations.
   * Email architecture: SMTP (Push), POP3/IMAP (Pull), MIME.
   * File Transfer Protocol (FTP): Control connection (Port 21, Out-of-band) vs Data connection (Port 20).
