# LogiTrack Frontend

## 1. Nom du projet

**Nom du projet :** LogiTrack Frontend

---

# 2. Présentation du projet

LogiTrack Frontend est une application web développée avec React 19 et Vite permettant de gérer une plateforme logistique. Elle offre une interface moderne pour l'authentification, la gestion des clients, des produits et des commandes. L'application communique avec une API Spring Boot sécurisée par JWT afin de gérer les données en temps réel selon les rôles des utilisateurs.

---

# 3. Problématique

Les entreprises de logistique ont besoin d'une interface simple permettant de gérer efficacement leurs clients, leurs produits et leurs commandes tout en contrôlant les accès selon les rôles des utilisateurs.

Cette application propose une interface sécurisée permettant de centraliser toutes les opérations de gestion et de faciliter le suivi des commandes.

---

# 4. Fonctionnalités principales

- Authentifier les utilisateurs avec JWT
- Gérer les clients (CRUD)
- Gérer les produits (CRUD)
- Gérer les commandes
- Rechercher et filtrer les données
- Consulter les statistiques du tableau de bord
- Protéger les routes selon le rôle utilisateur
- Gérer la pagination et le tri des données

---

# 5. Technologies utilisées

| Technologie | Utilisation dans le projet |
|-------------|----------------------------|
| React 19 | Développement de l'interface utilisateur |
| Vite | Outil de développement et de build |
| React Router DOM | Gestion de la navigation |
| Axios | Communication avec l'API REST |
| React Hook Form | Gestion des formulaires |
| Yup | Validation des formulaires |
| CSS3 | Mise en forme de l'interface |
| Material UI | Composants graphiques |
| Git & GitHub | Gestion des versions |

---

# 6. Installation et lancement

## 6.1 Prérequis

- Node.js
- npm
- Git
- Backend LogiTrack en cours d'exécution
- VS Code ou IntelliJ IDEA

---

## 6.2 Cloner le dépôt

```bash
git clone https://github.com/Rida1019-taki/LogiTrack_FrontEnd.git
```

---

## 6.3 Ouvrir le dossier

```bash
cd LogiTrack_FrontEnd
```

---

## 6.4 Installer les dépendances

```bash
npm install
```

---

## 6.5 Variables d'environnement

Créer un fichier `.env`

```env
VITE_API_URL=http://localhost:8080
```

---

## 6.6 Lancer le projet

```bash
npm run dev
```

---

## 6.7 Ouvrir le projet

```
http://localhost:5173
```

---

# 7. Captures d'écran

## Capture 1

### Login

```md
![Login](screenshots/login.png)
```

Cette capture montre la page de connexion.

---

## Capture 2

### Dashboard

```md
![Dashboard](screenshots/dashboard.png)
```

Cette capture montre le tableau de bord après authentification.

---

# 8. Contribution personnelle

J'ai développé l'ensemble de l'interface utilisateur avec React.

J'ai implémenté :

- l'authentification JWT ;
- les Axios Interceptors ;
- les Auth Guard et Role Guard ;
- la gestion des clients ;
- la gestion des produits ;
- la gestion des commandes ;
- la pagination ;
- la recherche et le filtrage ;
- le tableau de bord ;
- l'intégration avec l'API Spring Boot.

---

# 9. Difficultés rencontrées

## Difficulté 1

### Problème rencontré

Protéger les routes selon les rôles utilisateur.

### Recherches / Tests

Étude de React Router DOM, JWT et Protected Routes.

### Solution

Création des composants ProtectedRoute et RoleGuard.

### Ce que j'ai appris

La sécurisation des routes côté client avec React.

---

## Difficulté 2

### Problème rencontré

Gestion automatique des erreurs HTTP.

### Recherches / Tests

Utilisation des Axios Interceptors.

### Solution

Création d'une configuration Axios centralisée permettant d'ajouter automatiquement le JWT et de gérer les erreurs 401, 403, 404 et 500.

### Ce que j'ai appris

L'utilisation des intercepteurs Axios pour centraliser la communication avec l'API.

---

# 10. Améliorations possibles

- Ajouter un mode sombre.
- Ajouter des graphiques interactifs pour les statistiques.
- Ajouter des tests unitaires.
- Déployer l'application sur Vercel.

Ces améliorations permettront d'améliorer l'expérience utilisateur, la qualité du projet et sa disponibilité en ligne.

---

# Architecture des pages

- Login
- Register
- Dashboard
- Clients
- ClientDetails
- ClientForm
- Products
- ProductDetails
- ProductForm
- Orders
- OrderDetails
- OrderForm
- Users
- Profile
- AccessDenied
- NotFound

---

# Composants

- Navbar
- Sidebar
- DashboardCard
- ClientList
- ClientForm
- ProductList
- ProductForm
- OrderList
- OrderForm
- Pagination
- SearchBar
- StatusFilter
- ProtectedRoute
- RoleGuard
- Loader
- ConfirmDialog
- NotFound

---

# Sécurité

L'application utilise :

- JWT Authentication
- Axios Request Interceptor
- Axios Response Interceptor
- Protected Routes
- Role Guard
- Gestion automatique des erreurs HTTP (401, 403, 404, 500)
- Déconnexion automatique lorsque le JWT expire.

---

# Fonctionnalités du Dashboard

- Nombre de clients
- Nombre de produits
- Nombre de commandes
- Nombre de commandes en attente
- Nombre de commandes expédiées
- Nombre de commandes livrées
- Produits avec stock faible
- Produit le plus commandé
- Commandes récentes

---

# Auteur

**Rida Taki**

Développeur Full-Stack Java | Spring Boot | React | Mobile

GitHub : https://github.com/Rida1019-taki

LinkedIn : *(ajoutez votre profil LinkedIn)*

Portfolio : *(ajoutez le lien de votre portfolio)*