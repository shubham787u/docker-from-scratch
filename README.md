
## 1- ! It is necessory for all code at a first time,
* 1 FROM node:latest
* 2 COPY . .  
* 3 RUN npm install
* 4 EXPOSE 4000
* 5 CMD [ "node", "index.js" ]



## 2- !In a Dockerfile, comments start with 
##  !This is a full-line comment
* FROM node:20-alpine

## 3- !Set the working directory
* WORKDIR /app
* COPY package*.json ./
* RUN npm install   # ❌ inline comments like this are NOT safe, see below
* ! Start the app
* CMD ["node", "server.js"]

## 4- On terminal-
*  ! 1 docker build -t [Docker Image name] . ---> on vs code terminal
*  ! 2 docker images

## 5- Docker folder structure---

* docker-playground/
 ├── 01-basics/            # run, pull, ps, exec, logs
 ├── 02-dockerfile/        # simple Node app image
 ├── 03-compose/           # Node + MongoDB with docker-compose
 ├── 04-volumes-networks/
 ├── 05-mern-app/          # full React + Express + Mongo setup
 └── README.md             # notes and commands cheatsheet

## 6 - Valumes Explained part - 1
* C:\Users\HP\Desktop\Node App>docker system prune -a
WARNING! This will remove:
  - all stopped containers
  - all networks not used by at least one container
  - all images without at least one container associated to them
  - all build cache

 * Are you sure you want to continue? [y/N] - y

## 7 - Update Image by this command(if we changes in our code and want to not make the any other docker file so used this command with name - like v2,or v3 or any other name with dot . for same directory)

* C:\Users\HP\Desktop\Node App>docker build -t my-node-app:v2 . 
[+] Building 13.4s (9/9) FINISHED          docker:desktop-linux
 => [internal] load build definition from dockerfile       0.1s
 => => transferring dockerfile: 121B                       0.1s
 => [internal] load metadata for docker.io/library/node:l  2.5s
 => [auth] library/node:pull token for registry-1.docker.  0.0s
 => [internal] load .dockerignore                          0.0s
 => => transferring context: 82B                           0.0s
 => [internal] load build context                          0.1s
 => => transferring context: 3.89kB                        0.1s
 => CACHED [1/3] FROM docker.io/library/node:latest@sha25  0.1s
 => => resolve docker.io/library/node:latest@sha256:7cac8  0.1s
 => [2/3] COPY . .                                         0.3s
 => [3/3] RUN npm install                                  7.2s
 => exporting to image                                     2.7s
 => => exporting layers                                    0.8s
 => => exporting manifest sha256:068fdd53243af66029cd94aa  0.0s
 => => exporting config sha256:0d9ccd5449195c9ea4d514a65c  0.0s
 => => exporting attestation manifest sha256:b04b36f6586e  0.0s
 => => exporting manifest list sha256:6780b0b049c4c8fa96d  0.0s
 => => naming to docker.io/library/my-node-app:v2          0.0s
 => => unpacking to docker.io/library/my-node-app:v2       1.6s

 ## 8 - Here's a corrected version
* FROM node:20-alpine

* WORKDIR /app

* COPY package*.json ./
RUN npm ci --omit=dev

* COPY . .

* ENV NODE_ENV=production
EXPOSE 4000

USER node
CMD ["node", "index.js"]

## 9 - Valumes Explained part - 2
* A valume is storage mechanism,
* store separetely from the container's filesystem.
* Changes made in the local project directory are automatically reflected inside the container.

## 10- C:\Users\HP\Desktop\Node App>npm i nodemon
* C:\Users\HP\Desktop\Node App>docker run --name my-container -p 4000:4000 --rm

* FROM node:latest
* RUN npm install -g nodemon
* WORKDIR /app
* COPY . .  
* RUN npm install
* EXPOSE 4000
* CMD [ "npm", "run", "dev" ]

* C:\Users\HP\Desktop\Node App>docker run --name my-container -p 4000:4000 --rm -v "C:/Users/HP/Desktop/Node App:/app" my-node-app 


## 11- Docker: Compose.yaml File Explained 
* A tool for managing multiple container easily,
* A YAML configuration file for definging multi-container,
* Use YAML syntax (Yet Another Markup Language),

## 12 - C:\Users\HP\Desktop\Node App>docker compose up
* make automatic docker image file and run it, by using this command,

* C:\Users\HP\Desktop\Node App>docker compose up
[+] Building 10.9s (13/13) FINISHED                             
 => [internal] load local bake definitions                 0.0s
 => => reading from stdin 505B                             0.0s
 => [internal] load build definition from dockerfile       0.1s
 => => transferring dockerfile: 162B                       0.1s
 => [internal] load metadata for docker.io/library/node:l  1.9s
 => [auth] library/node:pull token for registry-1.docker.  0.0s
 => [internal] load .dockerignore                          0.0s
 => => transferring context: 100B                          0.0s
 => [1/5] FROM docker.io/library/node:latest@sha256:7cac8  0.1s
 => => resolve docker.io/library/node:latest@sha256:7cac8  0.1s
 => [internal] load build context                          0.0s
 => => transferring context: 5.08kB                        0.0s
 => CACHED [2/5] RUN npm install -g nodemon                0.0s
 => CACHED [3/5] WORKDIR /app                              0.0s
 => [4/5] COPY . .                                         0.2s
 => [5/5] RUN npm install                                  4.8s
 => exporting to image                                     2.1s
 => => exporting layers                                    0.4s
 => => exporting manifest sha256:afaf93b2fdc149cfe83e2ed6  0.0s
 => => exporting config sha256:54004964333e9aae0b89d16106  0.0s
 => => exporting attestation manifest sha256:a84041bbb519  0.0s
 => => exporting manifest list sha256:22c41e0c3d48797fd69  0.0s
 => => naming to docker.io/library/nodeapp-img:latest      0.0s
 => => unpacking to docker.io/library/nodeapp-img:latest   1.4s
 => resolving provenance for metadata file                 0.0s
[+] up 3/3
 ✔ Image nodeapp-img       Built                           24.8s
 ✔ Network nodeapp_default Created                          0.1s
 ✔ Container my_container  Created                          0.3s
Attaching to my_container
my_container  | 
my_container  | > node-app@1.0.0 dev
my_container  | > nodemon --legacy-watch index.js
my_container  | 
my_container  | [nodemon] 3.1.14
my_container  | [nodemon] to restart at any time, enter `rs`
my_container  | [nodemon] watching path(s): *.*
my_container  | [nodemon] watching extensions: js,mjs,cjs,json
my_container  | [nodemon] starting `node index.js`
my_container  | App is running on prot no 👍: 4000

## 13 - Docker: How to Upload Image on Docker Hub
* 
C:\Users\HP\Desktop\Node App>docker build -t shubham5480/my-node-app .      
[+] Building 14.7s (11/11) FINISHED        docker:desktop-linux
 => [internal] load build definition from dockerfile       0.2s
 => => transferring dockerfile: 162B                       0.1s
 => [internal] load metadata for docker.io/library/node:l  3.4s
 => [auth] library/node:pull token for registry-1.docker.  0.0s
 => [internal] load .dockerignore                          0.1s
 => => transferring context: 100B                          0.0s
 => [1/5] FROM docker.io/library/node:latest@sha256:7cac8  0.1s
 => => resolve docker.io/library/node:latest@sha256:7cac8  0.1s
 => [internal] load build context                          0.2s
 => => transferring context: 7.41kB                        0.1s
 => CACHED [2/5] RUN npm install -g nodemon                0.0s
 => CACHED [3/5] WORKDIR /app                              0.0s
 => [4/5] COPY . .                                         0.2s
 => [5/5] RUN npm install                                  7.4s
 => exporting to image                                     2.6s
 => => exporting layers                                    0.7s
 => => exporting manifest sha256:3e960705ab3134f503f23fc3  0.0s
 => => exporting config sha256:b518edd257b0c769e10cb3fd55  0.0s
 => => exporting attestation manifest sha256:00f8cf8f1e84  0.0s
 => => exporting manifest list sha256:e2356f081d2d3acda45  0.0s
 => => naming to docker.io/shubham5480/my-node-app:latest  0.0s
 => => unpacking to docker.io/shubham5480/my-node-app:lat  1.6s

View build details: docker-desktop://dashboard/build/desktop-linux/desktop-linux/syws75qa8b58wzldx5kj9yuuh

* And check it by - docker images,

## 14 - Clone the Docker Image from Docker Hub - 
* C:\Users\HP\Desktop\Node App>docker pull shubham5480/my-node-app 
Using default tag: latest
latest: Pulling from shubham5480/my-node-app
54a0408b6d3e: Already exists 
f0be6780dc18: Already exists 
e549f9f54b60: Already exists 
dc4bc93348d3: Pull complete 
133e21d3e00f: Already exists 
4cd4e6e68ace: Pull complete 
02fe839e34d3: Already exists 
3559f793de7d: Pull complete 
019d4a00be97: Already exists 
3aec4b1711d6: Pull complete 
c2acb1a7e244: Already exists 
44136fa355b3: Download complete 
f5778cdabbc7: Download complete 
Digest: sha256:e2356f081d2d3acda450ce4ef1f93b4bd8687e93fa15ae2a34e56f15f6e3eed6
Status: Downloaded newer image for shubham5480/my-node-app:latest
docker.io/shubham5480/my-node-app:latest

## 15 - Docker: How to Host Image on Play with Docker

*  
C:\Users\HP\Desktop\Node App> docker buildx build --platform linux/amd64 -t shubham5480/my-node .
[+] Building 11.9s (11/11) FINISHED        docker:desktop-linux
 => [internal] load build definition from dockerfile       0.1s
 => => transferring dockerfile: 162B                       0.0s
 => [internal] load metadata for docker.io/library/node:l  1.9s
 => [auth] library/node:pull token for registry-1.docker.  0.0s
 => [internal] load .dockerignore                          0.0s
 => => transferring context: 100B                          0.0s
 => [1/5] FROM docker.io/library/node:latest@sha256:7cac8  0.1s
 => => resolve docker.io/library/node:latest@sha256:7cac8  0.1s
 => [internal] load build context                          0.1s
 => => transferring context: 9.30kB                        0.0s
 => CACHED [2/5] RUN npm install -g nodemon                0.0s
 => CACHED [3/5] WORKDIR /app                              0.0s
 => [4/5] COPY . .                                         0.1s
 => [5/5] RUN npm install                                  6.5s
 => exporting to image                                     2.7s
 => => exporting layers                                    0.9s
 => => exporting manifest sha256:9b6475f91da74a5aa55f6846  0.0s
 => => exporting config sha256:4e0584b546b47e32070b3552dd  0.0s
 => => exporting attestation manifest sha256:55e746e0baae  0.0s
 => => exporting manifest list sha256:0c48ee47119719a019c  0.0s
 => => naming to docker.io/shubham5480/my-node:latest      0.0s
 => => unpacking to docker.io/shubham5480/my-node:latest   1.4s

View build details: docker-desktop://dashboard/build/desktop-linux/desktop-linux/kty85jxsyeyfl0q6m77v8c4qe

## imp - C:\Users\HP\Desktop\Node App> docker images
                                            i Info →   U  In Use
IMAGE           ID             DISK USAGE   CONTENT SIZE   EXTRA
shubham5480/my-node-app:latest
                e2356f081d2d       1.83GB          456MB    U   
shubham5480/my-node:latest
                0c48ee471197       1.83GB          456MB        

C:\Users\HP\Desktop\Node App>
C:\Users\HP\Desktop\Node App>

## 16 - play with Docker - 
* Play with docker is a platform where our images run here for time limit of 4 hours only and do not need to run on local it on the docker desktop.

## Notes Points--------
* Build the image first, if you haven't:
bash
docker build -t my-node-app .

* Other versions:

bash
# Simple run, no live reload
docker run -p 4000:4000 my-node-app

# Run in the background (detached)
docker run -d --name my-container -p 4000:4000 my-node-app

# Run your Docker Hub image
docker run -p 4000:4000 shubham5480/my-node-app

* Useful commands after that:
bash
docker ps                    # running containers
docker logs my-container     # see output
docker stop my-container     # stop it

* You can skip all of this with Compose, which already has your settings in compose.yaml:

bash
docker compose up

Then open http://localhost:4000.

## Docker interview commands
## 1. Images
bash

docker build -t myapp:v1 .           # build image from Dockerfile
docker images                        # list images
docker pull node:20-alpine           # download image
docker push username/myapp:v1        # upload to Docker Hub
docker tag myapp:v1 username/myapp:v1  # rename/tag an image
docker rmi <image>                   # remove image
docker image prune -a                # remove unused images
docker history <image>               # see image layers

## 2. Containers
bash
docker run -d -p 4000:4000 --name app myapp   # run in background
docker run -it ubuntu bash                    # interactive terminal
docker run --rm myapp                         # auto-delete after stop
docker ps                                     # running containers
docker ps -a                                  # all containers
docker stop <container>                       # graceful stop
docker start <container>                      # start stopped container
docker restart <container>
docker rm <container>                         # remove container
docker rm -f <container>                      # force remove
docker container prune                        # remove all stopped containers

## 3. Debugging
bash
docker logs <container>              # view logs
docker logs -f <container>           # follow logs live
docker exec -it <container> sh       # open shell inside running container
docker inspect <container>           # full details (IP, mounts, env)
docker stats                         # CPU/memory usage
docker top <container>               # processes inside container

## 4. Volumes
bash
docker volume create mydata
docker volume ls
docker volume inspect mydata
docker volume rm mydata
docker run -v mydata:/app/data myapp          # named volume
docker run -v "$(pwd)":/app myapp             # bind mount

## 5. Networks
bash
docker network ls
docker network create mynet
docker run --network mynet --name api myapp
docker network inspect mynet

##  6. Docker Compose

docker compose up                # start services
docker compose up -d             # in background
docker compose up --build        # rebuild images first
docker compose down              # stop and remove
docker compose down -v           # also remove volumes
docker compose ps
docker compose logs -f
docker compose exec <service> sh

## 7. Cleanup
bash
docker system prune              # unused containers, networks, dangling images
docker system prune -a           # also all unused images
docker system df                 # disk usage

##  8. Dockerfile instructions
Instruction	 - Purpose

FROM	- Base image
WORKDIR	- Set working directory
COPY	- Copy files into image
ADD	- Like COPY, plus URLs and tar extraction
RUN	- Execute at build time
CMD	- Default command at run time (can be overridden)
ENTRYPOINT	- Fixed command at run time
ENV	- Set environment variable
ARG	- Build-time variable
EXPOSE -	Document the port
VOLUME	- Declare mount point
USER	- Run as non-root user

## Common interview questions with short answers ---

1. Image vs container?
An image is a read-only blueprint. A container is a running instance of it.

2. CMD vs ENTRYPOINT?
CMD provides the default command and can be overridden at docker run. ENTRYPOINT is the fixed executable, and arguments are appended to it.

3. COPY vs ADD?
COPY just copies files. ADD can also extract tar files and download URLs. Prefer COPY.

4. RUN vs CMD?
RUN executes during build and creates a layer. CMD executes when the container starts.

5. What is a volume, and why use it?
It is storage outside the container's filesystem. It persists data after the container is deleted and allows sharing between containers.

6. Bind mount vs volume?
A bind mount links a specific host path. A volume is managed by Docker. Use bind mounts for development and volumes for production data.

7. EXPOSE vs -p?
EXPOSE is only documentation. -p actually publishes the port to the host.

8. How do you reduce image size?
Use alpine or slim base images, use multi-stage builds, add a .dockerignore, and combine RUN commands.

9. How does layer caching work?
Each instruction creates a layer. If a layer and everything above it are unchanged, Docker reuses the cache. That's why you copy package.json and run npm install before copying the rest of the code.

10. Docker vs virtual machine?
Containers share the host OS kernel, so they are lightweight and start in seconds. VMs run a full OS each and are heavier.

11. What does docker compose do?
It defines and runs multi-container apps from a single YAML file.

12. How do containers communicate?
Through a shared Docker network, using the service or container name as hostname.

13. How do you pass environment variables?

bash
docker run -e PORT=4000 myapp
docker run --env-file .env myapp

14. Why not use node:latest in production?
It's large and its version can change unexpectedly. Pin a version such as node:20-alpine.

15. What is multi-stage build?

dockerfile----------------

FROM node:20 AS build
WORKDIR /app
COPY . .
RUN npm ci && npm run build

FROM node:20-alpine
COPY --from=build /app/dist ./dist
CMD ["node", "dist/index.js"]


## MERN-specific example-----
yaml file

services:
  mongo:
    image: mongo
    volumes:
      - mongo-data:/data/db

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - MONGO_URL=mongodb://mongo:27017/mydb
    depends_on:
      - mongo

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"

volumes:
  mongo-data: