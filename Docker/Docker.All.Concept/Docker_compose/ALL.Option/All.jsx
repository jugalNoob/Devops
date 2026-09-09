version: "3.8"  # Compose file version

services:        # Define containers
  service_name:  # Name of the service/container
    image:       # Docker image to use (optional if build is used)
    build:       # Build context (Dockerfile directory)
    container_name:  # Optional explicit container name
    ports:       # Map container ports to host
    environment: # Set environment variables
    volumes:     # Mount volumes or bind-mounts
    depends_on:  # Specify startup dependencies
    networks:    # Connect to networks
    restart:     # Restart policy
    command:     # Override CMD in Dockerfile
    entrypoint:  # Override ENTRYPOINT in Dockerfile
    healthcheck: # Define container health checks
    logging:     # Configure log driver and options
    extra_hosts: # Add host-to-IP mapping
    deploy:      # Swarm mode options (replicas, resources)
    secrets:     # Docker secrets
    configs:     # Docker configs
