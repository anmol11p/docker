# stage 1 build
FROM node:20-alpine AS build
# FROM node:20 AS build → This stage is named build.
WORKDIR /app
COPY package*.json  ./
RUN npm install
COPY .env ./ 
COPY . . 
# stage 2 serve as static file to nginx
RUN npm run build
FROM nginx:1.29.1-alpine
COPY --from=build /app/dist /usr/share/nginx/html
# EXPOSE 80  give that in docker compose 

CMD [ "nginx","-g","daemon off;" ]