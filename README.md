AI Student Assistant Chatbot
A lightweight, full-stack web application that allows students to interact with Google's Gemini AI. This project uses a Node.js/Express backend to handle API requests securely and a simple HTML/CSS/JS frontend for the user interface.

 Features
Real-time Chat: Instant messaging interface for student queries.

Gemini AI Integration: Powered by the gemini-2.5-flash-lite model for fast, intelligent responses.

Secure Backend: Uses a proxy server to communicate with Google APIs, preventing API key exposure on the frontend.

Clean UI: Simple, distraction-free design for academic focus.

 Tech Stack
Frontend: HTML5, CSS3, Vanilla JavaScript

Backend: Node.js, Express.js

API: Google Generative AI (Gemini)

HTTP Client: Axios

Prerequisites
Before you begin, ensure you have the following installed:

Node.js (v16 or higher)

A Google Cloud Project with the Generative Language API enabled to get your API Key.

 Installation & Setup
Clone the repository:

Bash
git clone https://github.com/your-username/student-ai-chatbot.git
cd student-ai-chatbot
Install dependencies:

Bash
npm install express cors axios
Configure your API Key:
Open server.js and replace the API_KEY variable with your actual Google AI API key:

JavaScript
const API_KEY = "YOUR_ACTUAL_API_KEY_HERE";
Start the server:

Bash
node server.js
The server will run on http://localhost:3000.

Launch the Frontend:
Open index.html in your preferred web browser.

 Project Structure
index.html - The structure of the chat interface.

style.css - Styling for the chat container and messages.

script.js - Frontend logic to handle user input and fetch responses from the local server.

server.js - Node.js server that securely handles the AI API calls.
