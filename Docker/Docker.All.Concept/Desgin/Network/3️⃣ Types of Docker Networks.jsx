3️⃣ Types of Docker Networks
1️⃣ Bridge Network (default)

Most common network.

Host
 |
 |---- docker0 bridge
 |        |
 |   ------------ 
 |   |          |
 | Container1 Container2


Example:

docker network create my-network


Run containers:

docker run --network my-network app

2️⃣ Host Network

Container shares host network directly.

Host Network
     |
     |--- Container (same IP)


Command:

docker run --network host nginx


Example server:

Nginx

3️⃣ Overlay Network

Used in multi-host clusters.

Server 1                    Server 2
+---------+                 +---------+
|Container| <--Overlay-->   |Container|
+---------+                 +---------+


Used with orchestration like Docker Swarm.

4️⃣ Macvlan Network

Containers get real IP addresses on the network.

Router
  |
  |---- Container 192.168.1.10
  |---- Container 192.168.1.11


Used for legacy systems.