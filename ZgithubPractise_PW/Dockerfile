# Use the official Microsoft Playwright image (match version with your package.json)
FROM mcr.microsoft.com/playwright:v1.65.2-jammy

# Set the working directory inside the container
WORKDIR /app

# Copy package files first to leverage Docker layer caching
COPY . .

# Install project dependencies (use ci for clean, reproducible builds)
RUN npm ci

# Run Playwright tests in headless mode
CMD ["npx", "playwright", "test"]
