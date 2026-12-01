# Build tools for the websites: HTML sites, child themes and Kadence page code.
#   docker compose build            (once, and after package.json changes)
#   docker compose run --rm kit theme multivendorx
FROM node:22-alpine
WORKDIR /work
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
ENTRYPOINT ["/work/node_modules/.bin/tsx", "builder/cli.ts"]
CMD ["help"]
