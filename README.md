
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

## 12 -