# Docker & Docker Compose Practice

Using small full stack setuo to use **Docker** to package applications, and **Docker Compose** to orchestrate multiple containers and run them together. Beyond basic commands, learnt about more Docker concepts including:
- Virtual Machines and Containers
- Docker Networking
- Docker Volumes

## Containers Made

| Service   | How it’s built              | Host port → container port |
|-----------|-----------------------------|----------------------------|
| frontend  | Built from `./frontend`     | `5173 → 5173`              |
| backend   | Built from `./backend`      | `8000 → 7000`              |
| redis     | Pulled from Docker Hub (`redis`) | `6379 → 6379`         |

- **frontend** — Node / Vite app (`Dockerfile` runs `npm run dev`)
- **backend** — Node / Express app (`Dockerfile` runs `node index.js`)
- **redis** — official Redis image (no local Dockerfile)

From the project root:

```bash
docker compose up --build
```
## What Docker Compose Does
The docker compose file does the following:

1. Builds images for `frontend` and `backend` from their Dockerfiles
2. Pulls the `redis` image if needed
3. Starts all containers on one network (can add exact bridge network and volumes in docker compose file as well)
4. Publishes the ports listed above

```text
Host machine
  │
  ├─ :5173 ──► frontend container  (Vite)
  ├─ :8000 ──► backend container   (Express on :7000 inside)
  └─ :6379 ──► redis container
```

- Each custom service has its own `Dockerfile` under `frontend/` and `backend/`.
- `.dockerignore` used (like .gitignore), to ignore certain files and folders to be brought into the containers
- `docker-compose.yml` was the orchestrator as it defined containers, built context, and did port mapping
- Compose puts the containers on a shared default network so they can reach each other by **service name** (e.g. backend can talk to Redis at host `redis`).