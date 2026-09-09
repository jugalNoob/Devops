# FROM node:18 AS backend-builder
# WORKDIR /app
# COPY package*.json ./
# RUN npm install --production
# COPY . .

# FROM node:18-alpine
# WORKDIR /app
# COPY --from=backend-builder /app /app
# EXPOSE 9000
# CMD ["node", "index.js"]


FROM  node:18
WORKDIR  /app
COPY package*.js ./
RUN npm install
COPY  . .
EXPOSE 9000
CMD [ "node",'index.jsx' ]

