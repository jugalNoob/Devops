A. Networking

Connect containers together, expose ports, use custom networks.

Commands:

docker network ls           # list networks
docker network inspect <name>
docker network create mynet # create custom network
docker network connect mynet my-container


Useful if your webhook server needs to talk to a database container.


