import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const isProd = process.env.NODE_ENV === 'production';
const PORT = 3000;

// Initialize GoogleGenAI client (safe lazy initialization in routes/handlers if needed, or initialized here)
const apiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    if (!apiKey) {
      console.warn('GEMINI_API_KEY is not set in environment variables. Web requests for AI recommendations will yield structured fallback recommendations.');
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || 'PLACEHOLDER',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Route - Health Check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'healthy', time: new Date().toISOString() });
  });

  // API Route - AI Recommendations
  app.post('/api/recommend', async (req, res) => {
    const { name, age, interests, platforms, goals, customRemarks } = req.body;

    if (!age) {
      return res.status(400).json({ error: 'Child age is required for recommendations' });
    }

    try {
      const prompt = `You are a professional child education specialist, physical motor therapist, and family gaming advisor.
Recommend 3 genuine, highly praised video games for a child with this profile:
- Name: ${name || 'the child'}
- Age: ${age} years old
- Key Interests: ${interests && interests.length > 0 ? interests.join(', ') : 'Creative play, exploration'}
- Gaming Platforms: ${platforms && platforms.length > 0 ? platforms.join(', ') : 'Any platform'}
- Primary Learning Goals or Skills: ${goals && goals.length > 0 ? goals.join(', ') : 'Cognitive development'}
${customRemarks ? `- Parent's Custom Request: "${customRemarks}"` : ''}

Your recommendations MUST be educational, age-appropriate, and enjoyable.
For each of the 3 recommended games, return a structured JSON response matching the schema defined below.`;

      // If we don't have an API key, return a mock fallback to prevent crash, but if we do, call the official API
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        // Return a wonderful structured fallback payload
        return res.json({
          recommendations: [
            {
              title: "Minecraft Education Edition",
              matchReason: `Perfect for ${name || 'your child'}'s interest in spatial building and coding goals. It adapts directly to their age (${age} years) by encouraging creative block placements and sequence scripts.`,
              platformSuitability: `Fabulous on PC, Tablet, or Chromebook.`,
              learningAction: "Explore the built-in 'Hour of Code' tutorials or construct geometric scales of their favorite historical sites.",
              safetyTip: "Utilize localized offline hosting or designated server join keys to play safely with close friends and siblings."
            },
            {
              title: "Toca Life World",
              matchReason: `An exceptional, colorful sandbox built specifically for open roleplay, matching their creative and curious spirit.`,
              platformSuitability: `Highly accessible on Mobile and Tablet.`,
              learningAction: "Allows creation of complex story scenarios, enhancing emotional empathy, social narratives and design aesthetics.",
              safetyTip: "Completely offline by default. Keep in-app purchases password-gated under parent settings."
            },
            {
              title: "Alba: A Wildlife Adventure",
              matchReason: `A gorgeous scientific exploration matching their interest in exploration and science goals. Ideal for ${age}-year-olds who love animals.`,
              platformSuitability: `Great on Nintendo Switch, PC, and major consoles.`,
              learningAction: "Walk around cleaning shoreline plastic, photographing birds to catalog biological details, and learning about ecosystem balance.",
              safetyTip: "Completely offline single-player story. Cozy and stress-free."
            }
          ],
          note: "This is a pre-configured advisor selection. For real-time custom AI-powered results, please insert your GEMINI_API_KEY in Settings > Secrets."
        });
      }

      const client = getAiClient();
      const response = await client.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          systemInstruction: 'Provide only expert-level gaming advice for parents seeking safe, certified educational games for children. Be encouraging, warm, and highly practical.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              recommendations: {
                type: Type.ARRAY,
                description: 'Exactly 3 genuine game recommendations.',
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING, description: 'Genuine name of the recommended video game' },
                    matchReason: { type: Type.STRING, description: 'Direct relationship explaining why this game suits their specific age, interests, and diagnostic goals' },
                    platformSuitability: { type: Type.STRING, description: 'Which of the parent\'s selected platforms are ideal for this game' },
                    learningAction: { type: Type.STRING, description: 'A concrete, fun task or specific game Mode for the child to play to achieve educational gains' },
                    safetyTip: { type: Type.STRING, description: 'Critical parental warning, setup config, or online safety advice for this specific game' }
                  },
                  required: ['title', 'matchReason', 'platformSuitability', 'learningAction', 'safetyTip']
                }
              }
            },
            required: ['recommendations']
          }
        }
      });

      const responseText = response.text || '';
      const parsedData = JSON.parse(responseText.trim());
      res.json(parsedData);
    } catch (error: any) {
      console.error('Gemini API recommendation error:', error);
      res.status(500).json({
        error: 'Failed to generate custom recommendations. Please check your API configuration.',
        details: error.message
      });
    }
  });

  // Handle Vite middleware
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KidGameFinder custom Express server running on port ${PORT}`);
  });
}

startServer();
