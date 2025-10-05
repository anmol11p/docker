FROM node:latest
# COPY index.js /home/app/index.js
# COPY package.json /home/app/package.json

# we can do also
WORKDIR /home/app/
COPY package.json ./
RUN npm install
COPY . . 

EXPOSE 3000

CMD [ "node","index.js" ]

# docker build -t myapp .
# on docker hub 

#! 1 docker build -t anmolpanday/mynodeapp .
#!  2 docker push anmolpanday/mynodeapp .


