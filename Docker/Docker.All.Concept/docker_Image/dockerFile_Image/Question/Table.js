| Instruction   | Purpose                                             | Example                                         |
| ------------- | --------------------------------------------------- | ----------------------------------------------- |
| `FROM`        | Select base image                                   | `FROM node:18`                                  |
| `WORKDIR`     | Set working directory                               | `WORKDIR /app`                                  |
| `COPY`        | Copy files from host/build stage                    | `COPY . .`                                      |
| `ADD`         | Copy files + extra features like URL/tar extraction | `ADD app.tar.gz /app`                           |
| `RUN`         | Execute command while building image                | `RUN npm install`                               |
| `CMD`         | Default command when container starts               | `CMD ["node", "app.js"]`                        |
| `ENTRYPOINT`  | Define the main executable                          | `ENTRYPOINT ["node"]`                           |
| `EXPOSE`      | Document the port application uses                  | `EXPOSE 9000`                                   |
| `ENV`         | Set environment variable                            | `ENV NODE_ENV=production`                       |
| `ARG`         | Build-time variable                                 | `ARG NODE_VERSION=18`                           |
| `USER`        | Set user for commands/container                     | `USER node`                                     |
| `VOLUME`      | Define a mount point                                | `VOLUME /data`                                  |
| `LABEL`       | Add metadata                                        | `LABEL app="backend"`                           |
| `ONBUILD`     | Instruction executed when image is used as base     | `ONBUILD COPY . /app`                           |
| `SHELL`       | Change shell used by `RUN`                          | `SHELL ["/bin/bash", "-c"]`                     |
| `STOPSIGNAL`  | Set signal used to stop container                   | `STOPSIGNAL SIGTERM`                            |
| `HEALTHCHECK` | Define container health test                        | `HEALTHCHECK CMD curl -f http://localhost:9000` |
