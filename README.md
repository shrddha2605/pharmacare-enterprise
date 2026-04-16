# PharmaCare Enterprise SaaS 💊

**PharmaCare** is an advanced, production-ready React application that acts as a dual-sided enterprise platform. It features a complete **B2C Digital Patient E-Commerce Store** alongside a highly complex **B2B Pharmacy Administration & Point-of-Sale (POS)** backend.

Built for modern web standards, it relies heavily on Glassmorphism design principles, reactive global state architectures, and simulated AI predictive modelling for inventory management.

---

## 🚀 Key Features

### 🛍️ B2C Patient E-Commerce Portal
*   **Interactive Storefront (`/shop`):** Categorized browsing engine highlighting trending medicines with dynamic rating cards.
*   **AI Smart Search:** Intelligent search bar that allows searching by symptoms (e.g., typing "Fever" directly suggests "Paracetamol").
*   **Functional Shopping Cart & Checkout:** Persistent global state cart featuring `+` and `-` quantity modifiers, flat delivery rate calculation, and automatic 5% GST tax math formatting a clean Order Invoice.
*   **Customer Wishlist & Profile:** Users can "Heart" an item to push it to a global wishlist stored inside their dedicated Account Profile tracking mock Order Histories and daily smart pill notifications.
*   **Portal Switcher:** A globally injected floating developer toggle to seamlessly bounce between the Store and the Admin workspace.

### 💼 B2B Back-Office & Pharmacist POS
*   **Cashier Point of Sale (`/pos`):** A high-speed interface for physical checkout operations featuring barcode-scan mockups and instant tax calculations.
*   **AI Inventory Forecasting (`/inventory`):** Dynamic inventory table that categorizes stock based on simulated predictive demand indexes (High/Medium/Low priority) to stop reactive stocking.
*   **Live Analytics Dashboard (`/dashboard`):** Real-time `recharts` generated UI visualizing total revenue generated vs stock depletion curves.
*   **Omnipresent AI Copilot Widget:** A floating AI chatbot docked in the Admin software to assist pharmacists with rapid dosage checking. 
*   **Role-based Security Engine:** Global toggle in the settings module allowing the viewpoint to switch between a global Admin, a Staff viewer, or a Pharmacist.

---

## 💻 Tech Stack
- **Framework:** React.js + Vite
- **Styling:** Tailwind CSS (Strictly utilizing a custom #FFD101 Yellow and Action-Black brand theme)
- **Animations:** Framer Motion (Entrance rendering, interactive micro-animations)
- **Icons:** Lucide React
- **Data Visualization:** Recharts
- **State Management:** React Context API (`AppDataContext`)
- **Routing:** React Router v6

---

## ⚙️ Installation & Usage

### 1. Clone the repository
```bash
git clone https://github.com/your-username/pharmacare-enterprise.git
cd pharmacare-enterprise
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Development Server
```bash
npm run dev
```

### 4. Open in Browser
Visit `http://localhost:5173/` in your local browser to view the Public Landing page!

---

## 🚧 Upcoming Roadmap (Future Work)
- Integration with external **OpenAI API** to replace the AI Copilot mock logic.
- Hooking the Context state into **Supabase / Firebase** for persistent database storage rather than relying strictly on browser memory.
- Implementation of **Stripe Payment Gateways** inside the patient B2C Checkout flow.
- A functional Telemedicine Video Chat room using WebRTC.

---

<p align="center">
  <i>Built as an advanced E-Health full-stack simulation.</i>
</p>
