import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import { GoogleGenerativeAI } from '@google/generative-ai'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config()

const app = express()

// Port configuration
const PORT = process.env.PORT || 3001

// Global Middlewares
app.use(cors())
app.use(express.json())

// Rate limiting middleware to prevent quota exhaustion (max 20 requests per min per IP)
const chatLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute window
  max: 20, // limit each IP to 20 requests per minute
  message: { error: 'Too many requests from this IP. Please try again in a minute.' },
  standardHeaders: true,
  legacyHeaders: false
})

// Uptime health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Core chat generation endpoint
app.post('/api/chat', chatLimiter, async (req, res) => {
  const { message, history, webSearch } = req.body

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Message query parameter is required.' })
  }

  let sources = []

  // Step 1: Query Tavily Search API if enabled
  if (webSearch) {
    const TAVILY_API_KEY = req.headers['x-tavily-api-key'] || process.env.TAVILY_API_KEY
    if (TAVILY_API_KEY) {
      try {
        console.log(`[Tavily] Executing web search for: "${message}"`)
        const searchResponse = await fetch('https://api.tavily.com/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            api_key: TAVILY_API_KEY,
            query: message,
            search_depth: 'advanced',
            max_results: 5
          })
        })

        if (searchResponse.ok) {
          const searchData = await searchResponse.json()
          sources = (searchData.results || []).map(r => ({
            title: r.title || 'Untitled Source',
            url: r.url || '',
            content: r.content || ''
          }))
          console.log(`[Tavily] Retrieved ${sources.length} sources successfully.`)
        } else {
          console.error(`[Tavily] API returned error status: ${searchResponse.status}`)
        }
      } catch (err) {
        // Fallback: log error and continue with empty sources
        console.error('[Tavily] Error querying search API:', err.message)
      }
    } else {
      console.warn('[Tavily] Warning: TAVILY_API_KEY not configured. Skipping web search.')
    }
  }

  // Step 2: Build Structured prompt for Gemini
  let prompt = `You are OmniSearch AI, an intelligent conversational search assistant. Answer the user's question clearly and concisely.

Instructions:
Answer the user's question using the search results/sources listed below. Cite sources inline like [1], [2] where relevant. If the sources do not fully answer the question, supplement them using your own knowledge. Be concise, clear, and write in clean markdown format.
`

  // Include dialogue history (limited to the last 10 exchanges)
  if (history && Array.isArray(history) && history.length > 0) {
    const historyText = history
      .slice(-10)
      .map(msg => {
        const role = msg.role === 'user' ? 'User' : 'Assistant'
        const content = msg.content || msg.text || ''
        return `${role}: ${content}`
      })
      .join('\n')
    
    prompt += `\n### Conversation History:\n${historyText}\n`
  }

  // Include retrieved web sources
  if (sources.length > 0) {
    const sourcesText = sources
      .map((source, index) => {
        return `[${index + 1}] Title: ${source.title}\nURL: ${source.url}\nExcerpt: ${source.content}`
      })
      .join('\n\n')
    
    prompt += `\n### Search Results (Sources):\n${sourcesText}\n`
  } else if (webSearch) {
    prompt += `\n### Search Results:\nNo web sources could be retrieved.\n`
  }

  // Final user query
  prompt += `\n### User Question:\n${message}\n`

  // Step 3: Call Gemini API using Generative AI SDK
  const GEMINI_API_KEY = req.headers['x-gemini-api-key'] || process.env.GEMINI_API_KEY
  if (!GEMINI_API_KEY) {
    console.error('[Gemini] Missing GEMINI_API_KEY')
    return res.status(500).json({ error: 'Gemini API key is not configured.' })
  }

  try {
    console.log('[Gemini] Sending content prompt to gemini-3.5-flash...')
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY)
    // Using the recommended stable model
    const model = genAI.getGenerativeModel({ model: 'gemini-3.5-flash' })

    const result = await model.generateContent(prompt)
    const response = await result.response
    const answer = response.text()
    
    console.log('[Gemini] Response compiled successfully.')

    // Step 4: Return formatted JSON
    res.json({
      answer: answer,
      sources: sources.map(s => ({ title: s.title, url: s.url }))
    })

  } catch (err) {
    console.error('[Gemini] API error during text generation:', err)
    res.status(500).json({ error: 'Failed to compile response from LLM services.' })
  }
})

// Start Server listener
app.listen(PORT, () => {
  console.log(`==================================================`)
  console.log(`OmniSearch AI Backend running on: http://localhost:${PORT}`)
  if (!process.env.GEMINI_API_KEY) {
    console.warn(`⚠️  [Warning] GEMINI_API_KEY is not set or is empty in .env.`)
    console.warn(`             You can enter it in the frontend Settings Control or add it to .env and restart.`)
  }
  if (!process.env.TAVILY_API_KEY) {
    console.warn(`⚠️  [Warning] TAVILY_API_KEY is not set or is empty in .env.`)
    console.warn(`             Web Search features will be disabled unless keys are passed in the request header.`)
  }
  console.log(`==================================================`)
})
