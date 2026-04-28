FROM node:22-alpine AS build
WORKDIR /app

ARG VITE_API_BASE_URL=http://localhost:5030
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

COPY src/frontend/procurepay-web/package*.json ./
RUN npm ci

COPY src/frontend/procurepay-web/ ./
RUN npm run build

FROM nginx:1.27-alpine AS runtime
COPY src/frontend/procurepay-web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
