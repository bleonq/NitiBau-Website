# MANAGED BY TERRAFORM
FROM --platform=linux/amd64 node:22.4.0-alpine

WORKDIR /app

COPY . .

ENV NEXT_TELEMETRY_DISABLED 1

RUN npm install

RUN npm run build

EXPOSE 3000

RUN adduser -D 999

RUN chown -R 999:999 /app

USER 999

CMD ["npm", "start"]