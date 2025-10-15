const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const OpenAI = require('openai');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Initialize OpenAI (gracefully handle missing API key)
let openai = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
} else {
  console.warn('⚠️  OPENAI_API_KEY not set. The server will return fallback suggestions.');
}

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// AI Suggestions Endpoint (ONLY endpoint needed!)
app.post('/api/ai-suggestions', async (req, res) => {
  try {
    const { resumeData } = req.body;
    
    // Validate input
    if (!resumeData) {
      return res.status(400).json({ 
        success: false, 
        error: 'Resume data is required' 
      });
    }
    
    const prompt = `Analyze this resume and provide 3-5 specific, actionable suggestions for improvement. Focus on:
1. Professional summary enhancement
2. Experience descriptions (use action verbs, quantification, impact)
3. Skills organization and relevance
4. Overall formatting and ATS compatibility
5. Grammar and clarity

Resume data:
Name: ${resumeData.personal?.fullName || 'Not provided'}
Summary: ${resumeData.personal?.summary || 'Not provided'}
Experience: ${resumeData.experience?.length || 0} entries
Education: ${resumeData.education?.length || 0} entries
Skills: ${resumeData.skills?.length || 0} skills
Projects: ${resumeData.projects?.length || 0} projects

Full details: ${JSON.stringify(resumeData, null, 2)}

Provide suggestions in this EXACT JSON format:
[
  {
    "section": "section name",
    "current": "current text if applicable or empty string",
    "suggestion": "detailed, actionable suggestion",
    "type": "improvement or tip"
  }
]`;

    if (!openai) {
      // No API key → immediate fallback
      const suggestions = getFallbackSuggestions(resumeData);
      return res.json({ success: true, suggestions, fallback: true, message: 'OPENAI_API_KEY missing; returning fallback suggestions.' });
    }

    console.log('🤖 Requesting AI suggestions...');

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are an expert resume coach and ATS optimization specialist. Provide specific, actionable advice that will help candidates get interviews. Always respond with valid JSON array."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1500
    });

    const responseText = completion.choices[0].message.content;
    console.log('📝 AI Response received');
    
    // Parse AI response
    let suggestions;
    try {
      suggestions = JSON.parse(responseText);
    } catch (parseError) {
      console.error('Failed to parse AI response, using fallback');
      suggestions = getFallbackSuggestions(resumeData);
    }

    res.json({ 
      success: true, 
      suggestions,
      tokens_used: completion.usage?.total_tokens || 0
    });

  } catch (error) {
    console.error('❌ AI Suggestions error:', error.message);
    
    // Return fallback suggestions on error
    const fallbackSuggestions = getFallbackSuggestions(req.body.resumeData);
    
    res.json({ 
      success: true, 
      suggestions: fallbackSuggestions,
      fallback: true,
      message: 'Using fallback suggestions. Check your API key or rate limits.'
    });
  }
});

// Fallback suggestions function
function getFallbackSuggestions(resumeData) {
  const suggestions = [];
  
  // Summary suggestion
  if (!resumeData.personal?.summary || resumeData.personal.summary.length < 50) {
    suggestions.push({
      section: "Professional Summary",
      current: resumeData.personal?.summary || "",
      suggestion: "Add a compelling 3-4 sentence summary highlighting your experience, key skills, and career goals. Start with strong action words like 'Results-driven', 'Experienced', or 'Innovative'.",
      type: "improvement"
    });
  } else {
    suggestions.push({
      section: "Professional Summary",
      current: resumeData.personal?.summary,
      suggestion: "Consider adding quantifiable achievements (e.g., 'increased sales by 30%', 'managed team of 10') to make your summary more impactful.",
      type: "improvement"
    });
  }
  
  // Experience suggestion
  if (resumeData.experience?.length > 0) {
    suggestions.push({
      section: "Experience",
      suggestion: "Use the STAR method (Situation, Task, Action, Result) for bullet points. Start each point with action verbs like 'Led', 'Developed', 'Implemented', 'Increased', 'Reduced'.",
      type: "tip"
    });
    
    suggestions.push({
      section: "Experience",
      suggestion: "Quantify your achievements wherever possible. Numbers catch recruiters' attention (e.g., 'Improved efficiency by 25%', 'Managed $500K budget', 'Trained 15 team members').",
      type: "tip"
    });
  }
  
  // Skills suggestion
  if (resumeData.skills?.length > 0) {
    suggestions.push({
      section: "Skills",
      suggestion: "Group skills by category (Technical Skills, Soft Skills, Languages, Tools & Frameworks) for better readability and ATS optimization.",
      type: "tip"
    });
  } else {
    suggestions.push({
      section: "Skills",
      suggestion: "Add relevant skills for your target role. Include both technical and soft skills. Research job descriptions to identify keywords.",
      type: "improvement"
    });
  }
  
  // General formatting tip
  suggestions.push({
    section: "General",
    suggestion: "Keep your resume to 1-2 pages. Use consistent formatting, bullet points for readability, and ensure there are no spelling or grammar errors.",
    type: "tip"
  });
  
  return suggestions.slice(0, 5); // Return max 5 suggestions
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`✅ Ready to provide AI suggestions!`);
});