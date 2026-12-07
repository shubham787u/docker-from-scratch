
## 1- ! It is necessory for all code at a first time,
# FROM node:latest
# COPY . .  
# RUN npm install
# EXPOSE 4000
# CMD [ "node", "index.js" ]



## 2 - !In a Dockerfile, comments start with #
##  !This is a full-line comment
# FROM node:20-alpine

## !Set the working directory
# WORKDIR /app

# COPY package*.json ./
# RUN npm install   # ❌ inline comments like this are NOT safe, see below

## ! Start the app
# CMD ["node", "server.js"]

## !----------------------------------------------------
## 3- ! 1 docker build -t my-app[Docker Image name] ---> on vs code terminal

##  ! 2 docker images

## Docker folder structure---

docker-playground/
├── 01-basics/            # run, pull, ps, exec, logs
├── 02-dockerfile/        # simple Node app image
├── 03-compose/           # Node + MongoDB with docker-compose
├── 04-volumes-networks/
├── 05-mern-app/          # full React + Express + Mongo setup
└── README.md             # notes and commands cheatsheet

## 9 - Valumes Explained
C:\Users\HP\Desktop\Node App>docker system prune -a
WARNING! This will remove:
  - all stopped containers
  - all networks not used by at least one container
  - all images without at least one container associated to them
  - all build cache

Are you sure you want to continue? [y/N] 



