# ==========================================
# ChatNovaIA - Dockerfile de Producción
# ==========================================

# Etapa 1: Compilación (Debian glibc compatible con rolldown y esbuild)
FROM node:22-slim AS builder

WORKDIR /app

# Forzar modo development en builder para asegurar instalación de Vite, TypeScript y esbuild
ENV NODE_ENV=development

# Copiar manifiestos de paquetes
COPY package*.json ./

# Instalar todas las dependencias necesarias para compilar
RUN npm ci --include=dev

# Copiar el código fuente
COPY . .

# Compilar en modo producción (el ENV development de arriba solo sirve para instalar devDependencies)
RUN NODE_ENV=production npm run build:all

# ==========================================
# Etapa 2: Imagen Ligera de Ejecución (Runner)
# ==========================================
FROM node:22-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Utilidades mínimas para healthcheck
RUN apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*

# Copiar manifiestos e instalar solo dependencias de producción
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Copiar artefactos compilados y estáticos
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/dist-server ./dist-server
COPY --from=builder /app/public ./public

# Exponer el puerto configurado
EXPOSE 3000

# Diagnóstico de salud del contenedor
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD curl -f http://localhost:3000/api/webhook/meta/status || exit 1

# Iniciar servidor de producción
CMD ["node", "dist-server/server.js"]
