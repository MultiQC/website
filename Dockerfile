#######################################################################
#
#            FOR DEVELOPMENT ONLY, NOT PRODUCTION USE
#
# Command to run the website dev server:
#   docker run -i -t -p 3000:3000 <image>
#
#######################################################################

FROM node:24-alpine AS runtime
WORKDIR /app

# Install dependencies first so they are cached between source changes
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Run the website DEV SERVER
EXPOSE 3000
CMD ["npm", "run", "dev", "--", "--port", "3000"]
