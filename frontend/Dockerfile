# Stage 1: Build the React app
FROM node:20-alpine AS build

WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine

# Remove default nginx config
RUN rm /etc/nginx/conf.d/default.conf

# Copy the template (uses envsubst for BACKEND_HOST)
COPY nginx.conf /etc/nginx/templates/default.conf.template

# Copy built React app
COPY --from=build /app/dist /usr/share/nginx/html

# Default: backend is on localhost (ECS awsvpc). Override in Docker Compose.
ENV BACKEND_HOST=127.0.0.1

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
