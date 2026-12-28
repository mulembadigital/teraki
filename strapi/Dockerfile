FROM node:22-alpine

# libvips para o sharp (otimização de imagens) + ferramentas de build
RUN apk add --no-cache build-base gcc autoconf automake zlib-dev libpng-dev vips-dev git

ENV NODE_ENV=production
WORKDIR /opt/app

COPY package.json package-lock.json ./
RUN npm install -g npm@^11 && npm ci --no-audit --no-fund

COPY . .
RUN npm run build

RUN mkdir -p public/uploads
EXPOSE 1337

CMD ["npm", "run", "start"]
