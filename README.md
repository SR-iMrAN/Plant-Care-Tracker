# 🌿 Plant Care Tracker – A Plant Management Web App

**Live URL:**  
Firebase: [https://plant-care-tracker-46c5b.web.app/](https://plant-care-tracker-46c5b.web.app/)

## Project Purpose

Plant Care Tracker is a responsive and user-friendly full-stack web application designed to help users track and manage care tasks for their indoor and outdoor plants. The app allows users to log watering schedules, care levels, and plant health, with personalized dashboards and private route protections.

## Key Features

- Firebase Authentication with Email/Password and Google
- Protected Routes for Add Plant, My Plants, and View Details
- Add, Edit, View, and Delete plant records with validation
- SweetAlert2 & React Toastify for success/error feedback
- Sorting functionality (Next Watering Date / Care Level)
- Light/Dark mode toggle for better UX
- Meaningful and visually rich 404 page
- Fully responsive design for all devices
- Loading spinners during data fetching
- Unique UI themed around Mango Plants 🌱
- Firebase JWT token used to preserve login on reload
- Tooltip and animations with Lottie and React Tooltip

## Pages and Routes

- Home (Slider, New Plants, Extra Sections)
- Login and Register with validation and password strength
- All Plants (View All + Sorting + Detail View)
- Add Plant (Private Route with Form)
- My Plants (Private: Update/Delete/Manage)
- View Details Page (Private)
- Update Plant Page (Pre-filled Form)
- 404 Not Found Page with creative design

## NPM Packages Used

- `react`
- `react-router-dom`
- `firebase`
- `tailwindcss`
- `axios`
- `sweetalert2`
- `react-toastify`
- `date-fns`
- `react-tooltip`
- `lottie-react`
- `classnames`
- `daisyui`

## Hosting & Deployment

The client is deployed on Firebase at:  
[https://plant-care-tracker-46c5b.web.app/](https://plant-care-tracker-46c5b.web.app/)

## Notes

- All sensitive credentials are stored securely in `.env` and not pushed to GitHub.
- No Lorem Ipsum — all text and alerts are meaningful.
- Unique visual theming and consistent UI/UX maintained throughout.
- Persistent login using `onAuthStateChanged` and JWT storage.

---

/***
 *     _    _____              _         __                     ___            _ 
 *    | |  /__   \   /\  /\   /_\     /\ \ \   /\ /\   /\_/\   /___\  /\ /\   | |
 *    | |    / /\/  / /_/ /  //_\\   /  \/ /  / //_/   \_ _/  //  // / / \ \  | |
 *    | |   / /    / __  /  /  _  \ / /\  /  / __ \     / \  / \_//  \ \_/ /  | |
 *    | |   \/     \/ /_/   \_/ \_/ \_\ \/   \/  \/     \_/  \___/    \___/   | |
 *    |_|                                                                     |_|
 */
