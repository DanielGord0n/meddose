FROM node:18-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci --only=production

# Copy source code
COPY src/ ./src/

# Create logs directory
RUN mkdir -p logs

# Create non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S aptamer -u 1001

# Change ownership
RUN chown -R aptamer:nodejs /app
USER aptamer

EXPOSE 3001

CMD ["npm", "start"]
