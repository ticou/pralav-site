# Utilisation de l'image Node.js officielle comme base
FROM node:18-alpine

# Définir le répertoire de travail dans le conteneur
WORKDIR /app

# Copier les fichiers package.json et package-lock.json
# pour installer les dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm install --production

# Copier tout le reste du projet dans le conteneur
COPY . .

# Construire l'application si c'est un projet Astro ou Next.js
RUN npm run build

# Exposer le port sur lequel l'application va tourner
EXPOSE 3000

# Démarrer l'application en mode preview
CMD ["npm", "run", "preview", "--port", "3000"]
