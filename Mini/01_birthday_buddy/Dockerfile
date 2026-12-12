# 1. Start with Node.js and npm
FROM node:26-bookworm

# 2. Set the working directory inside the container
WORKDIR /app

# 3. Copy package files first, so dependency installation can be cached
COPY package*.json ./

# 4. Install exactly the dependencies recorded in package-lock.json
RUN npm ci

# 5. Copy the application files into the container
COPY . .

# 6. Document the port used by Vite
EXPOSE 5173

# 7. Start Vite and allow connections from outside the container
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]