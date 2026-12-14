# syntax=docker/dockerfile:1.7
FROM node:24-alpine AS base
RUN corepack enable
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

FROM base AS build
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ARG PUBLIC_TURNSTILE_SITE_KEY
ARG PUBLIC_CAL_LINK
RUN pnpm build
RUN pnpm prune --prod

FROM node:24-alpine AS runner
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4321
WORKDIR /app
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./
COPY --from=build /app/src/lib/automation ./src/lib/automation
COPY --from=build /app/src/lib/mailer.ts ./src/lib/mailer.ts
COPY --from=build /app/src/lib/tools/site-check.ts ./src/lib/tools/site-check.ts
COPY --from=build /app/src/lib/lead-source.ts ./src/lib/lead-source.ts
COPY --from=build /app/src/lib/leads ./src/lib/leads
ENV LEADS_DB=/var/lib/lkmedia-products/db/leads.sqlite
USER node
EXPOSE 4321
CMD ["node", "--import", "./src/lib/automation/worker.ts", "./dist/server/entry.mjs"]
