| Command                           | Purpose                      |
| --------------------------------- | ---------------------------- |
| `docker images`                   | List all images              |
| `docker pull <image>`             | Download image from registry |
| `docker build -t name:tag .`      | Build image from Dockerfile  |
| `docker rmi <image>`              | Remove image                 |
| `docker tag src tgt:tag`          | Tag image                    |
| `docker push <image>`             | Push image to registry       |
| `docker save -o file.tar <image>` | Save image to file           |
| `docker load -i file.tar`         | Load image from file         |
| `docker image prune`              | Remove unused images         |
| `docker history <image>`          | Show image layers/history    |




docker image all commands

Got it! Let’s make a complete, easy-to-understand guide for Docker image commands. I’ll include all the essential ones you’ll use in day-to-day work.

Docker Image Commands Cheat Sheet
1. List Images
docker images


or the newer syntax:

docker image ls


Shows all downloaded images.

Columns: REPOSITORY, TAG, IMAGE ID, SIZE, CREATED.

2. Pull an Image from Docker Hub
docker pull <image_name>:<tag>


Example:

docker pull node:20


Pulls Node.js version 20 from Docker Hub.

3. Build an Image
docker build -t <image_name>:<tag> <path_to_dockerfile>


Example:

docker build -t my-webhook:latest .


Builds an image from a Dockerfile in the current directory (.).

-t tags the image with a name and optional version.

4. Remove an Image
docker rmi <image_name_or_ID>


Example:

docker rmi my-webhook:latest
docker rmi cd193d990633  # using image ID


If the image has running containers, you must remove containers first.

5. Tag an Image
docker tag <source_image> <target_image>:<tag>


Example:

docker tag my-webhook:latest myusername/my-webhook:1.0


Useful before pushing to Docker Hub or private registry.

6. Push an Image to Registry
docker push <image_name>:<tag>


Example:

docker push myusername/my-webhook:1.0


Make sure you docker login first.

7. Inspect an Image
docker image inspect <image_name_or_ID>


Shows metadata: layers, size, creation date, configuration.

8. Save an Image to a File
docker save -o <file_name>.tar <image_name>:<tag>


Example:

docker save -o my-webhook.tar my-webhook:latest


Useful for moving images without Docker Hub.

9. Load an Image from a File
docker load -i <file_name>.tar


Example:

docker load -i my-webhook.tar

10. Remove Unused Images (Prune)
docker image prune


Removes dangling images (untagged images).

Add -a to remove all unused images:

docker image prune -a

11. List Image History (Layers)
docker history <image_name>


Shows all layers and their sizes.