# 🚀 Realtime Server Application

A **scalable, low-latency realtime server application** built with Next.js, React, Tailwind CSS, and Party Kit Object, featuring a modern, mobile-first homepage that showcases live data capabilities, responsive design, and a clean, professional appearance.

---

## 🌟 Project Overview

This project demonstrates a robust approach to building collaborative, interactive real-time web applications. Leveraging **Next.js 15.5.2** for server-side rendering, **React 19** for dynamic UI, **Tailwind CSS v4** for styling, and **Party Kit Object** for state synchronization, it provides instant data updates across all users with a focus on maintainability and performance.

> See [`Realtime Server Application – Project Overview.md`](./Realtime%20Server%20Application%20%E2%80%93%20Project%20Overview.md) for the full architecture and onboarding details.

---

## 🏠 Home Page Design

The homepage combines all real-time components into a **mobile-first, modern layout** reflecting the best practices of the stack and your branding guidelines.

### **Design Concept**
- **Hero Section** – Highlights real-time capabilities with animated connection indicators and live user presence.
- **Live Demo Section** – Interactive panel showing real-time server metrics (CPU, memory, requests/sec, latency) with live charts.
- **Feature Cards** – Pulse and animate in response to live events, displaying platform strengths.
- **Responsive Layout** – Adapts to all devices, with accessible navigation and scalable visuals.
- **Subtle Animations** – Hover effects, pulsing indicators, and animated badges for a dynamic feel.
- **Dark/Light Theme Toggle** – Seamless integration via ShadCN UI.

#### **Key Sections**
1. **Modern Hero Section**
   - Gradient background, crisp typography
   - ConnectionIndicator (live users, server load, connection status)
   - Prominent CTAs: **Get Started** & **View Documentation**
2. **Live Stats Dashboard**
   - LiveDataDemo component: real-time metrics and charts
   - "Live Demo" badge, explanatory text
3. **Features Section**
   - FeatureCardGrid: animated cards and badges
   - Data synchronization, low latency, scalability
4. **Call-to-Action Section**
   - Modern card design with trust indicators (uptime, CDN, enterprise ready)
   - Multiple CTAs
5. **Footer**
   - Minimal, branded, copyright

All components leverage ShadCN UI with the established theme system and integrate previously-built realtime widgets.

---

## 🧑‍💻 Tech Stack

| Technology         | Role                                         |
|--------------------|----------------------------------------------|
| Next.js 15.5.2     | SSR, routing, API endpoints                  |
| React 19           | UI library, concurrent rendering             |
| Tailwind CSS v4    | Utility-first styling, rapid prototyping     |
| Party Kit Object   | Real-time state sync, collaborative backend  |
| ShadCN UI          | Accessible component library, theme system   |

---

## 🔗 Live Realtime Functionality

### **WebSocket Infrastructure**
- **WebSocket Service** (`src/lib/websocket.ts`)
  - Connection handling, auto-reconnection, message routing
  - Simulated real-time data for demo
  - Connection status monitoring
- **React Hooks** (`src/hooks/useWebSocket.ts`)
  - `useWebSocket()` – manages socket lifecycle
  - `useRealtimeMetrics()` – feeds metrics data
  - `useConnectionStatus()` – tracks connection state

### **Enhanced Components**
- **ConnectionIndicator** – shows live user count, server load, online/offline status
- **LiveDataDemo** – real-time charts and metrics for system health
- **FeatureCardGrid** – animated cards react to live events, show current stats

### **Key Features**
- ✅ Live WebSocket Connection (demo server: `echo.websocket.org`)
- ✅ Auto-Reconnection
- ✅ Real-time Metrics: CPU, memory, requests, latency
- ✅ Interactive Visualizations: charts, progress bars
- ✅ Live System Events & Connection Status

---

## 📂 Project Structure

```
realtime-server-app/
│
├── package.json, next.config.js, tailwind.config.js, postcss.config.js, README.md
├── public/
├── src/
│   ├── app/            # Next.js App Router, layouts, API
│   ├── components/
│   │   ├── ui/         # ShadCN UI primitives
│   │   ├── realtime/   # ConnectionIndicator, LiveDataDemo, FeatureCardGrid
│   ├── styles/         # Tailwind/global CSS
│   ├── lib/            # WebSocket service, PartyKit client setup, helpers
│   ├── hooks/          # useWebSocket, useRealtimeMetrics, etc.
│   ├── context/        # Providers for real-time and theme
│   ├── types/          # TypeScript definitions
│   └── server/         # PartyKit server logic, data-store
└── tests/              # Unit/integration tests
```

> For a full folder-to-feature map and onboarding legend, see **Realtime Server Application – Project Overview.md**.

---

## 🛠️ Getting Started

1. **Install dependencies**
   ```sh
   npm install
   ```
2. **Run locally**
   ```sh
   npm run dev
   ```
3. **Open your browser**
   - Visit [http://localhost:3000](http://localhost:3000)
   - Explore the live homepage, interact with real-time demos

4. **Configure WebSocket endpoint**
   - The demo uses `echo.websocket.org`. For production, set your endpoint in `src/lib/websocket.ts`.

---

## 📸 Demo Storyboard

The homepage storyboard features:
- **Hero**: Live badge, user count, server status
- **Demo**: Live charts, metrics update every second
- **Features**: Cards pulse and animate on live events
- **CTAs**: Clear actions to onboard, docs, and sign up
- **Trust Indicators**: Uptime, enterprise readiness
- Fully responsive, dark/light theme, accessible, and performant.

---

## 🧑‍🏫 Onboarding Notes

- **Component structure** follows logical grouping for easy navigation and contribution.
- **All realtime components** are plug-and-play and can be reused across other pages.
- **Follow README and Project Overview** for architecture, folder mapping, and design rationale.

---

## 📝 License

This project is MIT licensed – see [`LICENSE`](./LICENSE) for details.

---

## 📬 Contributing

- Fork the repo, create a feature branch, and open a PR!
- Please follow the established folder structure and use descriptive commit messages.
- See [`CONTRIBUTING.md`](./CONTRIBUTING.md) for guidelines.

---

## 💬 Support & Community

For issues, questions, or feature requests, [open an issue](https://github.com/sisovin/realtime-server-app/issues).

---

## 🤝 Acknowledgements

Thanks to the maintainers of Next.js, React, Tailwind CSS, Party Kit, ShadCN UI, and all contributors.

---

**Realtime Server Application** – Experience the power of modern web collaboration!
