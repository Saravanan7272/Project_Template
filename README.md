# Simple React + Node.js Project Template

## 📁 Project Structure
```text
Project
 ├── backend  (Node.js + Express + MongoDB ) code goes here
 └── frontend (React) goes here
```

##  1. How to Setup and Run the Backend

1. Open a terminal and go into the `backend` folder:
   ```bash
   cd backend
   ```
2. Install the required packages:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm run dev
   ```
   *You should see "Server is running on port: http://localhost:8000" in your terminal.*

### Where to paste your Backend Code:
Open the `backend/server.js` file. You can replace the entire contents of this file with the backend code from your Notion notes.

---

##  2. How to Setup and Run the Frontend

1. Open a **NEW** terminal (leave the backend running) and go into the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install the required packages:
   ```bash
   npm install
   ```
3. Start the React app:
   ```bash
   npm run dev
   ```
   *It will give you a local link (usually `http://localhost:5173`). Click it or copy it into your browser.*

### Where to paste your Frontend Code:
Open the `frontend/src/App.jsx` file. You can replace the entire contents of this file with the React code from your Notion notes. 
*(If you have CSS styles in your notes, you can paste them into `frontend/src/App.css`)*

### Adding Separate Components (Optional):
We have set up an example component in `frontend/src/components/ExampleComponent.jsx`. 
If you want to add separate components from the notes:
1. Create a new file in the `frontend/src/components` folder.
2. Import and call them in your `App.jsx` like this:

```jsx
import YourComponent from './components/YourComponent';

function App() {
  return (
    <div>
      <YourComponent />
    </div>
  )
}
```

---

### General Tips:

- **Database:** It is highly recommended to use **MongoDB Atlas Cloud**. You can [sign up for free on MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register), create a cluster, and get the connection string credentials. Paste this connection string into your `backend/.env` file. Alternatively, you can use your own local MongoDB setup, but using the Atlas Cloud DB is usually simpler and faster to get going!
- **Terminals:** Make sure you keep **both** terminals (one for backend, one for frontend) open and running at the same time to test the full application!
