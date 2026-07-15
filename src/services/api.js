/**
 * API services for OmniSearch AI.
 * Communicates with the Express backend, with an automatic fallback to
 * local mock animations if the backend server is offline or errors.
 */

const API_BASE_URL = 'http://localhost:3001';

// Pre-configured mock responses for the local fallback generator
const MOCK_ANSWERS = {
  default: `I am **OmniSearch AI** (Demo Offline Mode). I am currently running in offline fallback mode because I couldn't reach the backend server.

To enable the real AI:
1. Set up your \`.env\` file in the root directory.
2. Run \`npm start\` to launch the backend Express server.

Here is what you can ask me to test the UI:
* **"How do I set up Tailwind CSS v4 with Vite?"**
* **"What is React Markdown?"**
* **"Tell me about the features of OmniSearch AI."**`,

  tailwind: `### Tailwind CSS v4 with Vite Setup (Demo Fallback)

Tailwind CSS v4 is designed to be fully configuration-free. 

To configure it in your Vite project:
1. Install package dependencies:
   \`\`\`bash
   npm install tailwindcss @tailwindcss/vite
   \`\`\`
2. Register the Vite plugin inside \`vite.config.js\`.
3. Import Tailwind into your primary CSS stylesheet (\`src/index.css\`):
   \`\`\`css
   @import "tailwindcss";
   \`\`\`

*Note: This is a pre-canned offline response.*`,

  react: `### React & Single Page App Development (Demo Fallback)

**React** is a popular component library for UI building. Combined with Vite, it allows instant Hot Module Replacement (HMR) and fast esbuild compiles. 

*Note: This is a pre-canned offline response.*`,

  omnisearch: `### About OmniSearch AI (Demo Fallback)

**OmniSearch AI** resolves context gaps using search-augmented answers:
1. **Web Search**: Queries Google/Bing.
2. **Citations**: Collapses sources inline.
3. **Themes**: Toggles dark/light modes.

*Note: This is a pre-canned offline response.*`
};

const MOCK_SOURCES = [
  {
    title: "Tailwind CSS v4 - Installation Guide",
    url: "https://tailwindcss.com/docs/v4-beta",
    snippet: "Tailwind CSS v4 introduces a new compiler designed for speed, built-in CSS cascades, and full Vite integration without config files."
  },
  {
    title: "Vite Official Documentation",
    url: "https://vite.dev/guide/",
    snippet: "Vite is a build tool that aims to provide a faster and leaner development experience for modern web projects."
  },
  {
    title: "React Official Reference Docs",
    url: "https://react.dev",
    snippet: "React lets you build user interfaces out of individual pieces called components. Create your own React components."
  }
];

/**
 * Sends a chat message to the Node.js Express server.
 * Falls back to offline mock replies if the backend is down.
 * @param {string} query The user's input question
 * @param {boolean} useWebSearch Whether to execute web search
 * @param {Array} history Conversation history
 * @param {object} callbacks Progress hooks { onSearchStart, onSearchDone, onLLMStart, onChunk, onDone }
 */
export async function sendMessage(query, useWebSearch, history = [], callbacks = {}) {
  const {
    onSearchStart = () => {},
    onSearchDone = () => {},
    onLLMStart = () => {},
    onChunk = () => {},
    onDone = () => {}
  } = callbacks;

  // Format history messages into the { role, content } format expected by the backend
  const formattedHistory = history.map(msg => ({
    role: msg.role === 'user' ? 'user' : 'model', // Map role standard
    content: msg.text || msg.content || ''
  }));

  try {
    if (useWebSearch) {
      onSearchStart();
    } else {
      onLLMStart();
    }

    // Call local Node.js Express server
    const geminiApiKey = localStorage.getItem('geminiApiKey') || '';
    const tavilyApiKey = localStorage.getItem('tavilyApiKey') || '';

    const reqHeaders = {
      'Content-Type': 'application/json'
    };

    if (geminiApiKey) reqHeaders['x-gemini-api-key'] = geminiApiKey;
    if (tavilyApiKey) reqHeaders['x-tavily-api-key'] = tavilyApiKey;

    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: reqHeaders,
      body: JSON.stringify({
        message: query,
        history: formattedHistory,
        webSearch: useWebSearch
      })
    });

    if (!response.ok) {
      let serverErrMsg = `Http error status: ${response.status}`;
      try {
        const errJson = await response.json();
        if (errJson && errJson.error) {
          serverErrMsg = errJson.error;
        }
      } catch (parseErr) {
        // ignore JSON parsing errors
      }
      const serverError = new Error(serverErrMsg);
      serverError.isServerError = true;
      throw serverError;
    }

    const data = await response.json();
    const answer = data.answer || '';
    const sources = data.sources || [];

    if (useWebSearch) {
      onSearchDone(sources);
      onLLMStart();
    }

    // Simulate word-by-word streaming typing effect from the fully compiled response
    let currentText = '';
    const words = answer.split(/(\s+)/);
    
    for (let i = 0; i < words.length; i++) {
      currentText += words[i];
      onChunk(currentText);
      await new Promise((resolve) => setTimeout(resolve, 20)); // typing speed
    }

    onDone(answer, sources);

  } catch (err) {
    if (err.isServerError) {
      // Propagate the specific backend API error to be shown in the UI
      throw err;
    }
    console.warn(`[Backend Connection Failed] ${err.message}. Falling back to mock responses.`);
    // Trigger the mock local response generator
    await simulateMockResponse(query, useWebSearch, callbacks);
  }
}

/**
 * Simulates a local offline response for click-testing and development.
 */
async function simulateMockResponse(query, useWebSearch, callbacks) {
  const {
    onSearchStart = () => {},
    onSearchDone = () => {},
    onLLMStart = () => {},
    onChunk = () => {},
    onDone = () => {}
  } = callbacks;

  let sources = [];

  if (useWebSearch) {
    onSearchStart();
    // Simulate search delay (1 second)
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const lowerQuery = query.toLowerCase();
    if (lowerQuery.includes('tailwind')) {
      sources = [MOCK_SOURCES[0], MOCK_SOURCES[1]];
    } else {
      sources = [MOCK_SOURCES[2], MOCK_SOURCES[1]];
    }
    
    onSearchDone(sources);
  }

  onLLMStart();
  // Simulate LLM processing latency (1.2 seconds)
  await new Promise((resolve) => setTimeout(resolve, 1200));

  const lowerQuery = query.toLowerCase();
  let fullResponse = MOCK_ANSWERS.default;
  if (lowerQuery.includes('tailwind')) {
    fullResponse = MOCK_ANSWERS.tailwind;
  } else if (lowerQuery.includes('react') || lowerQuery.includes('vite')) {
    fullResponse = MOCK_ANSWERS.react;
  } else if (lowerQuery.includes('omnisearch') || lowerQuery.includes('assistant')) {
    fullResponse = MOCK_ANSWERS.omnisearch;
  }

  // Simulate word-by-word streaming
  let currentText = '';
  const words = fullResponse.split(/(\s+)/);
  
  for (let i = 0; i < words.length; i++) {
    currentText += words[i];
    onChunk(currentText);
    await new Promise((resolve) => setTimeout(resolve, 20));
  }

  onDone(fullResponse, sources);
}
