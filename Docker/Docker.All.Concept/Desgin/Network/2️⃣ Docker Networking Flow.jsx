2️⃣ Docker Networking Flow
Client Request
      |
      v
+------------+
| Host Port  |
|  3000      |
+------------+
      |
      v
+--------------------+
| Docker Network     |
| (Bridge Driver)    |
+--------------------+
      |
      v
+--------------------+
| Container (Node)   |
| Port 3000          |
+--------------------+


Example command:

docker run -p 3000:3000 node-app


Meaning:

Host:3000 → Container:3000
