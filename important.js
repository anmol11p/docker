//* Images
// images = Os

//* Container
// images ko run krne ke liye container chahiye hote hai

//? important command
// !check
// docker container ls -> give the list of all container that is running
// docker container ls -a -> give the list of all container
// docker images
//! to run  the container
// docker start <containerName>
// docker stop <containerName>

//! to run the image
//  docker run <imageName>

// !build image
// docker build -t myapp .
// on docker hub

//! to build  custom image and push into HUB
// 1 docker build -t anmolpanday/mynodeapp .
//* to push into dockerHub
// 2 docker push anmolpanday/mynodeapp .

// docker container ls
// docker container stop <containerid>
// docker container rm <containerid>

//! interact with bash
// docker run -it myapp bash

//? docker  port mapping

// docker run -it -p 2000:3000 myapp

//? pass environment variable
// docker run -it -e key=value -e key=value -p 2000:3000  myapp

//? layer caching
// docker cache the unchanged file

//? Docker compose
// Docker Compose is a tool that helps you define and manage multi-container Docker applications.

//* Instead of running each container one by one with docker run commands, Docker Compose lets you describe the whole application (services, networks, volumes) in a single YAML file (usually named docker-compose.yml). Then, with a single command (docker compose up), you can start everything together.

//> it look like :
/* version: "3.9"
services:
  postgres:
    image: postgres #hub.docker.com
    ports:
      - "5432": "5432"
    environment:
      POSTGRES_USER: postgres
      POSTGRES_DB: review
      POSTGRES_PASSWD: password
  redis:
    image: redis
    ports:
      - "6379": "6379"
*/

// how to run this :
// docker compose up
// docker compose up -d -> for run in bg

// how to stop:
// ctrl + c

// how to remove:
// docker compose down

//! run container with give the container and image name

// docker run -it --name my_container ubuntu

//? docker networking

//!check which container are connected to this n/w
// cmd -> docker network inspect bridge
//! n/w driver:-
//Bridge-> build connection b/w docker machine and actual host machine
//* cmd to check which type of n/w driver u have --> docker network ls
// if we run *PING google.com*  then it use docker bridge mapping that connect with host machine

//Host (	Remove network isolation between the container and the Docker host.)
// ->docker machine network run on host-usually used in when you don't want port mapping

//None->neither bridge used nor host used here

//! how to change network driver
// by default network mode is bridge to change it:
//*  docker run -it --network=host busybox
// docker run -it --network=none busybox
//! how to make your custom network

// docker network create -d <driver_name>  <n/w_name
// docker network create -d  bridge/host  youtube

// 1
//*  docker run -it --network=youtube --name tonystark ubuntu
// 2
//*  docker run -it --network=youtube --name drStrange  busybox

// now they can communicate with each other b/s of they are on same netwok
// ping drStrange

//* after this we can check how many container run on same network by :
// docker network inspect youtube(<n/w name )

//?imp-> whenever container is destroyed they delete previous memory with it

//* for this problem we use * docker volumes *
//! docker run -it -v C:/Users/Administrator/OneDrive/Desktop/docker-folder:/home/abc ubuntu

// ls
// cd home
// ls
// mkdir hello from docker

// after this you see that, it get permanent storage here

// you can resume the work after starting new container
// * docker run -it -v C:/Users/Administrator/OneDrive/Desktop/docker-folder:/home/abc busybox

//*============= you can create ur own custome volume so that you don't need to give path explicitly again and again============

// docker run -it mynodeapp bash  to check where is your file/folder or workdir

//!!!!!!!================== Important===================================

// while run the react app on docker at that time you give the host to 0.0.0.0
// "dev": "vite --host 0.0.0.0",

// how to connect with mongodb image
// docker exec -it <container name> mongosh

//???? when docker desktop is not open then goto task manager and killed that process

//!  when you want to exit git after cloning Remove-Item -Recurse -Force .git
