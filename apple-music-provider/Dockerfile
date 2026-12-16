
# Utiliser une image Node.js
FROM node:22-alpine

# Définir le dossier de travail
WORKDIR /app

# Copier les fichiers de configuration
COPY package*.json ./

# Installer les dépendances
RUN npm install

# Copier le reste du projet
COPY . .

# Le serveur utilise le port 3000
EXPOSE 3000

# Démarrer le serveur
CMD ["node", "server.js"]
