# Étape de build
FROM node:20-alpine AS build

WORKDIR /app

# Copie des fichiers de configuration pour installer les dépendances
COPY package.json package-lock.json* ./

# Installation des dépendances
RUN npm install

# Copie du reste des fichiers du projet
COPY . .

# Build du projet Astro
RUN npm run build

# Étape de production
FROM node:20-alpine AS runtime

WORKDIR /app

# Copie seulement les fichiers nécessaires depuis l'étape de build
COPY --from=build /app/dist /app/dist
COPY --from=build /app/node_modules /app/node_modules
COPY --from=build /app/package.json /app/package.json
# Si vous avez un fichier de configuration astro, copiez-le aussi
COPY --from=build /app/astro.config.mjs /app/astro.config.mjs 
# Exposition du port par défaut d'Astro
EXPOSE 4321

# Commande pour démarrer le serveur
CMD ["node", "./node_modules/.bin/astro", "preview", "--host", "0.0.0.0"]