# Use Node.js to build the React app
FROM node:26-bookworm AS build

# Set the working directory for the build
WORKDIR /app

# Copy package manifests first to make dependency installation cacheable
COPY package*.json ./

# Install the app's locked dependencies
RUN npm ci

# Copy the app source into the build stage
COPY . .

# Build the production files into /app/dist
RUN npm run build

# Use Nginx to serve the production files
FROM nginx:alpine

# Copy only the built files from the build stage into Nginx's web directory
COPY --from=build /app/dist /usr/share/nginx/html

# Document the port Nginx listens on
EXPOSE 80

# Keep Nginx running as the container's main process
CMD ["nginx", "-g", "daemon off;"]