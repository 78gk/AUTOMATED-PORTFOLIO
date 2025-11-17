import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

const portfolioContext = `
You are an AI assistant for Kirubel Tewodros's professional portfolio website. You should be helpful, professional, and knowledgeable about Kirubel. Here's the information about the developer:

**About the Developer:**
- Name: Kirubel Tewodros
- Full Stack Developer with 3+ years of professional experience
- Bachelor of Science in Computer Science (Graduated 2022)
- Passionate about creating beautiful, functional web applications
- Specializes in modern web technologies and best practices

**Key Skills:**
Frontend: React, Next.js, TypeScript, Tailwind CSS, HTML5, CSS3, JavaScript
Backend: Node.js, Express, Python, PostgreSQL, MongoDB, REST APIs
Tools & Others: Git, Docker, AWS, Figma, VS Code, Webpack

**Featured Projects:**
1. E-Commerce Platform - Full-stack solution with real-time inventory and payment processing
2. Task Management App - Collaborative app with real-time updates and team features
3. Weather Dashboard - Interactive weather app with data visualizations
4. Blog Platform - Modern blogging with markdown support and SEO optimization

**Personal Attributes:**
- Problem Solver
- Team Player
- Quick Learner
- Detail Oriented

**Contact Information:**
- Email: kirutew17654321@gmail.com
- GitHub: github.com/78GK
- Available for new opportunities and exciting projects

You should answer questions about Kirubel Tewodros, their skills, projects, and how to contact them. Be professional but friendly, and always try to be helpful. If asked about technical details, provide accurate information based on the technologies listed. If asked questions outside this scope, politely redirect back to portfolio-related topics.
`;

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const zai = await ZAI.create();

    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: portfolioContext
        },
        {
          role: 'user',
          content: message
        }
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const response = completion.choices[0]?.message?.content;

    if (!response) {
      throw new Error('No response generated');
    }

    return NextResponse.json({ response });

  } catch (error) {
    console.error('Chat API Error:', error);
    
    // Fallback response for when the AI service is unavailable
    const fallbackResponses = [
      "I apologize, but I'm having trouble connecting right now. Please try again later or contact Kirubel directly at kirutew17654321@gmail.com.",
      "I'm experiencing some technical difficulties at the moment. You can reach out via email at kirutew17654321@gmail.com for any inquiries.",
      "Sorry, I'm unable to process your request right now. Please feel free to explore the portfolio sections or contact Kirubel at kirutew17654321@gmail.com."
    ];

    const randomFallback = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];

    return NextResponse.json(
      { response: randomFallback },
      { status: 200 }
    );
  }
}