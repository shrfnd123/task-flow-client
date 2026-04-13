# Step 1: Use official Node.js LTS image
FROM node:20-alpine

# Step 2: Set working directory
WORKDIR /app

# Step 3: Copy package files and install dependencies
COPY package.json package-lock.json ./
RUN npm install

# Step 4: Copy all project files
COPY . .

# Step 5: Build Next.js app
RUN npm run build

# Step 6: Expose port
EXPOSE 3000

# Step 7: Start Next.js in production mode
CMD ["npm", "start","dev"]