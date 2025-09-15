📑 ContractPro

ContractPro is a React + Tailwind based contract management dashboard. It helps users browse, search, and filter contracts, view detailed insights, and simulate contract uploads with a responsive UI.

🚀 Setup Instructions
1. Clone the repository
git clone https://github.com/your-username/contractpro.git
cd contractpro

2. Install dependencies
npm install
# or
yarn install

3. Run the development server
npm start


App runs at: http://localhost:3000

4. Build for production
npm run build

🛠️ Tech Stack

React → Component-based UI framework

React Router → Dynamic routing (contract detail pages)

Tailwind CSS → Utility-first CSS for responsive design

Lucide Icons → Modern icons for navigation

Local JSON → Mock contract data (no backend required)

React State (useState, useEffect) → Manage sidebar, modals, uploads, and filters

✨ Features

📂 Contracts Dashboard – List of contracts with filtering & searching

🔍 Dynamic Detail Pages – View clauses, insights, and evidence per contract

📤 Upload Modal – Drag & drop or browse, simulate file upload with progress

📱 Responsive Sidebar – Hamburger menu on mobile

👤 User Profile Dropdown – Show username & logout option

⚡ Local Mock Data – Works without a backend

📌 Assumptions Made

Mock Data Only – No backend; contracts are loaded from /public/contractDetail.json.

Simulated Uploads – File uploads are faked using setTimeout to show progress.

Authentication Skipped – User state is local only, no real login/signup flow.

Mobile-First UI – Sidebar collapses into a hamburger for smaller screens.

Simple Data Model – Contracts include id, name, status, risk, clauses, insights, and evidence.
