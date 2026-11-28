<div align="center">

# 📦 LogiTrack Web Dashboard
### Modern Logistics & Supply Chain Operations Portal powered by React 19 & Vite

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![React Router](https://img.shields.io/badge/React_Router-v7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![Docker](https://img.shields.io/badge/Docker-Nginx_Alpine-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Axios](https://img.shields.io/badge/Axios-JWT_Bearer_Auth-5A29E4?style=for-the-badge&logo=axios&logoColor=white)](https://axios-http.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

<p align="center">
  The official frontend dashboard for the <a href="https://github.com/Rida1019-taki/logitrack-api">LogiTrack Enterprise API</a>. Built with React 19, Tailwind CSS v4, and Vite to deliver high-density warehouse inventory monitoring, multi-item order fulfillment, and client profile management.
</p>

[Key Modules](#-platform-modules) • [Full-Stack Flow](#-full-stack-ecosystem-flow) • [Docker Run](#-docker--quickstart) • [Author](#-author)

</div>

---

## 📌 Overview

**LogiTrack Web Dashboard** provides supply chain operators and warehouse dispatchers with an operational interface to manage clients, track catalog inventory levels, dispatch orders, and inspect low-stock threshold alerts in real time.

Designed for high-throughput daily usage, it connects seamlessly to the **LogiTrack REST API**, executing secured requests with JWT authentication and granular error toasts.

---

## ✨ Key Features

- 📊 **Supply Chain Overview:** Real-time dashboards visualizing total order counts, inventory distribution, and top-selling products.
- 📦 **Live Inventory Catalog:** Instant search and category-filtering over warehouse products with immediate visual indicators for low-stock warnings.
- 🛒 **Interactive Order Builder:** Multi-item purchase order assembly linked to verified client accounts with automatic line-item computation.
- 👥 **Customer Account Management:** Searchable client index with complete historical order ledgers and contact records.
- 🔐 **JWT Session Security:** Token-injected Axios service layer ensuring role-governed data protection.
- 🐳 **Production Docker Nginx Container:** Multi-stage Docker build ready for immediate cloud deployment.

---

## 🏗️ Full-Stack Ecosystem Flow

```mermaid
flowchart TD
    User["Warehouse Operator / Dispatcher"]

    subgraph FrontendPortal ["LogiTrack Web Dashboard (Port 80/5173)"]
        UI["React 19 Shell + Tailwind CSS v4"]
        Router["React Router v7 Navigation"]
        Forms["React Hook Form + Yup Validation"]
        Axios["Axios Interceptor (Bearer Token)"]
    end

    subgraph BackendEcosystem ["LogiTrack Microservices"]
        CoreAPI["LogiTrack Core API (Port 8080)"]
        NotifAPI["LogiTrack Notifications API (Port 8081)"]
    end

    Database[("MySQL Relational Database")]

    User --> UI
    UI --> Router
    Router --> Forms
    Forms --> Axios
    Axios -->|JSON + JWT Token| CoreAPI
    CoreAPI --> Database
    CoreAPI -.->|Trigger Event| NotifAPI
```

---

## 🧭 Platform Modules

| Route | View | Description |
|:---|:---|:---|
| `/login` | **Authentication** | Operator login with token issuance and persistent state |
| `/dashboard` | **Operations Hub** | Key metrics, low-stock warnings, and recent order feeds |
| `/clients` | **Client Directory** | List, search, register, and update client profiles |
| `/products` | **Warehouse Inventory**| Catalog management, price filtering, and stock updates |
| `/commandes` | **Order Fulfillment** | Multi-item order creation, status progression, and cancellation |

---

## 🐳 Docker & Quickstart

### Option 1: Run with Docker & Nginx (Production)

```bash
# 1. Clone the repository
git clone https://github.com/Rida1019-taki/logitrack-frontend.git
cd logitrack-frontend

# 2. Build image
docker build -t logitrack-web .

# 3. Run container
docker run -d -p 80:80 --name logitrack-ui logitrack-web
```

Navigate to `http://localhost`.

---

### Option 2: Local Development Setup

```bash
npm install
npm run dev
```

Navigate to `http://localhost:5173`. Ensure the [LogiTrack Core API](https://github.com/Rida1019-taki/logitrack-api) is running on port `8080`.

---

## 👨‍💻 Author

**Rida Taki**  
*Full Stack & Mobile Developer | Java, Spring Boot, React, Flutter*

- 🌐 **Portfolio:** [www.ridataki.dev](https://www.ridataki.dev/)
- 💼 **LinkedIn:** [linkedin.com/in/rida-taki-bb44a8350](https://www.linkedin.com/in/rida-taki-bb44a8350)
- 🐙 **GitHub:** [@Rida1019-taki](https://github.com/Rida1019-taki)
- ✉️ **Email:** [takirida72@gmail.com](mailto:takirida72@gmail.com)

---

<div align="center">
  <sub>Built with ❤️ by Rida Taki. If you found this repository useful, consider giving it a ⭐!</sub>
</div>
