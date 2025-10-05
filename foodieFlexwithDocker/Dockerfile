FROM node:latest
WORKDIR /app
COPY package*.json ./
# Copies both package.json and package-lock.json to Docker image
RUN npm install
COPY . .
EXPOSE 3000
CMD [ "npm","start" ]