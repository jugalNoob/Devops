5️⃣ Real Microservice Networking
                Client
                   |
                   v
             +-----------+
             |  Nginx    |
             | Load Bal. |
             +-----------+
                   |
        -------------------------
        |           |           |
   +---------+ +---------+ +---------+
   | API-1   | | API-2   | | API-3   |
   | Node.js | | Node.js | | Node.js |
   +---------+ +---------+ +---------+
         |
         v
     +--------+
     | Redis  |
     +--------+


All containers connect through Docker virtual network.

Technologies:

Node.js

Redis

Nginx