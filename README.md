# OmniSearch AI - Personal Search Assistant

OmniSearch AI is a premium single-page React chatbot application that answers questions using real-time Web Search combined with a Gemini Large Language Model (LLM).

---

## Architecture Overview

- **Frontend**: React + Tailwind CSS v4 + Vite + Lucide Icons. Features dark/light themes, auto-expanding text box, mobile collapsible sidebar drawer, and collapsible search sources lists.
- **Backend**: Node.js + Express. Performs Tavily web searches, constructs context prompts with conversation histories, rate limits queries to 20 requests/minute, and calls Gemini `gemini-2.0-flash`.

---

## API Keys Configuration

To run OmniSearch AI with live AI responses and search capability, you will need two API credentials:

### 1. Google Gemini API Key
1. Go to [Google AI Studio](https://aistudio.google.com/).
2. Log in with your Google account.
3. Click on **Create API Key**.
4. Copy the generated key.

### 2. Tavily Search API Key
1. Visit [Tavily AI](https://tavily.com/).
2. Create a free developer account.
3. Navigate to your dashboard and copy the default **API Key**.

---

## Getting Started

### Step 1: Environment Variables Setup
1. Copy the `.env.example` file to create your own `.env` file in the project root:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and fill in your keys:
   ```env
   PORT=3001
   GEMINI_API_KEY=your_copied_gemini_key_here
   TAVILY_API_KEY=your_copied_tavily_key_here
   ```

### Step 2: Install Dependencies
Run the install command in the root folder to download packages for both the Vite React frontend and Node Express backend:
```bash
npm install
```

### Step 3: Run the Application

You can run both servers on your system:

#### A. Start the Backend Express Server
Start the server listening on port `3001` (loads `.env` parameters):
```bash
npm start
```
*Note: If the server is offline or keys are blank, the frontend client will automatically fall back to mock demo responses to remain fully clickable!*

#### B. Start the Vite React Frontend
In a separate terminal window, launch the development frontend:
```bash
npm run dev
```

Open the printed URL (typically `http://localhost:5173`) in your browser to start chatting!

Author-ANUSHKA YADAV
