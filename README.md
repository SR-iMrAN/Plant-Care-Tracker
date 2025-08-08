# 🌿 Plant Care Tracker – Plant Management Web App

Plant Care Tracker is a responsive and user-friendly full-stack web application designed to help users track and manage care tasks for their indoor and outdoor plants. The app allows users to log watering schedules, care levels, and plant health, with personalized dashboards and private route protections.

🌐 Live Site: [https://plant-care-tracker-46c5b.web.app/](https://plant-care-tracker-46c5b.web.app/)

---

## 🚀 Key Features

- 🔐 Firebase Authentication (Email/Password + Google Sign-in)  
- 🔒 Protected Routes for Add Plant, My Plants, and View Details  
- 🌱 Add, Edit, View, and Delete plant records with validation  
- ✅ SweetAlert2 & React Toastify for success/error feedback  
- 📅 Sorting by Next Watering Date and Care Level  
- 🌗 Light/Dark mode toggle for better UX  
- 🎨 Meaningful and visually rich 404 Not Found page  
- 📱 Fully responsive design for all devices  
- ⏳ Loading spinners during data fetching  
- 🥭 Unique Mango Plant-themed UI  
- 🔐 Persistent login with Firebase JWT tokens  
- 💬 Tooltips and animations via Lottie and React Tooltip  

---

## 🧰 Technologies Used

- React  
- React Router DOM  
- Firebase (Authentication, Hosting)  
- Tailwind CSS + DaisyUI  
- Axios  
- SweetAlert2  
- React Toastify  
- date-fns  
- React Tooltip  
- Lottie React  
- classnames  

---

## 🖼️ Screenshot

![Plant Care Tracker Screenshot](./screenshot.png)  
*(Add your screenshot image named `screenshot.png` in the repo root or public folder)*

---

## 📦 Dependencies

- react  
- react-dom  
- react-router-dom  
- firebase  
- tailwindcss  
- axios  
- sweetalert2  
- react-toastify  
- date-fns  
- react-tooltip  
- lottie-react  
- classnames  
- daisyui  

---

## 🛠️ How to Run Locally

1. **Clone the repository:**

```bash
git clone https://github.com/SR-iMrAN/Plant-Care-Tracker.git
Navigate into the project folder:


cd plant-care-tracker
Install dependencies:


npm install
Create a .env file with your Firebase config and other environment variables.
(Example variables you might need:)


REACT_APP_FIREBASE_API_KEY=yourapikey
REACT_APP_FIREBASE_AUTH_DOMAIN=yourauthdomain
REACT_APP_FIREBASE_PROJECT_ID=yourprojectid
REACT_APP_FIREBASE_STORAGE_BUCKET=yourstoragebucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=yourmessagingsenderid
REACT_APP_FIREBASE_APP_ID=yourappid
Start the development server:

npm run dev
Open your browser and visit:


http://localhost:3000

/***
 *     _    _____              _         __                     ___            _ 
 *    | |  /__   \   /\  /\   /_\     /\ \ \   /\ /\   /\_/\   /___\  /\ /\   | |
 *    | |    / /\/  / /_/ /  //_\\   /  \/ /  / //_/   \_ _/  //  // / / \ \  | |
 *    | |   / /    / __  /  /  _  \ / /\  /  / __ \     / \  / \_//  \ \_/ /  | |
 *    | |   \/     \/ /_/   \_/ \_/ \_\ \/   \/  \/     \_/  \___/    \___/   | |
 *    |_|                                                                     |_|
 */
