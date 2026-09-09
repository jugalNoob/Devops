4️⃣ Real Production Architecture

Example for Node.js application

            Developer
                |
                v
         Build Docker Image
                |
                v
        +----------------+
        | Docker Registry|
        +----------------+
                |
                v
        +--------------------+
        | Production Server  |
        |--------------------|
        | Docker Engine      |
        |--------------------|
        | Container 1 (API)  |
        | Container 2 (Redis)|
        | Container 3 (Nginx)|
        +--------------------+


Example software used:

Node.js

Redis

Nginx