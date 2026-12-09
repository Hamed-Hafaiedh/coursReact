# Travel agency

Application de réservation de voyages avec un frontend React/Vite et une API Spring Boot.

## Frontend

Prérequis : Node.js et npm.

```powershell
npm install
npm run dev
```

Pour générer le build de production : `npm run build`.

## Backend

Prérequis : Java 25, PostgreSQL et la base de données `shop`.

Depuis la racine du dépôt, configurez le mot de passe PostgreSQL puis démarrez l'API :

```powershell
$env:DB_PASSWORD = "votre-mot-de-passe"
.\backend\mvnw.cmd -f backend\pom.xml spring-boot:run
```

La configuration utilise `DB_PASSWORD` (obligatoire). `DB_URL` et `DB_USERNAME` peuvent aussi être définis ; leurs valeurs par défaut ciblent une base locale `shop` avec l'utilisateur `postgres`.
