# Build tools: HTML sites (website/), the Astra Child theme and Kadence page code (theme/).
#   docker compose build            (once, and after package.json changes)
#   docker compose run --rm builder theme multivendorx
FROM node:22-alpine
WORKDIR /work
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
ENTRYPOINT ["/work/node_modules/.bin/tsx", "tools/cli.ts"]
CMD ["help"]
