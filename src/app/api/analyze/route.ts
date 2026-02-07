import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { text } = await request.json();
    
    if (!text || typeof text !== 'string') {
      return NextResponse.json({ error: 'Meeting text is required' }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    
    if (!apiKey) {
      // Return a mock response for demo purposes
      return NextResponse.json(getMockResponse(text));
    }

    const systemPrompt = `You are a sarcastic but helpful meeting analyzer. Your job is to determine if a meeting invite/agenda actually needs to be a meeting, or if it could be handled through other means.

Analyze the meeting and return a JSON response with:
- verdict: one of "meeting", "email", "slack", or "doc"
- confidence: a number 1-100 representing how confident you are
- reasoning: 1-2 sentences explaining why
- suggestions: array of 2-3 actionable suggestions for improving the meeting or alternative approach
- roast: a witty, slightly sarcastic one-liner about this meeting (keep it work-appropriate but cheeky)

Guidelines for verdict:
- "meeting" - Truly needs real-time discussion, complex decisions, brainstorming, or sensitive topics
- "email" - Status updates, announcements, simple decisions, anything that doesn't need real-time back-and-forth
- "slack" - Quick questions, simple coordination, things that need a fast response but not a meeting
- "doc" - Information sharing, documentation review, async collaboration

Be honest but funny. Most meetings are emails.`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Analyze this meeting invite/agenda:\n\n${text}` }
        ],
        temperature: 0.8,
        response_format: { type: 'json_object' },
      }),
    });

    if (!response.ok) {
      console.error('OpenAI API error:', response.status);
      return NextResponse.json(getMockResponse(text));
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content;
    
    if (!content) {
      return NextResponse.json(getMockResponse(text));
    }

    const result = JSON.parse(content);
    return NextResponse.json(result);
    
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze meeting' },
      { status: 500 }
    );
  }
}

function getMockResponse(text: string): {
  verdict: string;
  confidence: number;
  reasoning: string;
  suggestions: string[];
  roast: string;
} {
  const lowerText = text.toLowerCase();
  
  // Simple heuristic-based analysis for demo
  const meetingIndicators = ['brainstorm', 'discuss', 'decision', 'workshop', 'planning', 'retrospective', 'interview', 'presentation'];
  const emailIndicators = ['update', 'status', 'fyi', 'announce', 'inform', 'weekly update', 'share'];
  const slackIndicators = ['quick', 'sync', 'check-in', 'standup', '15 min', '10 min'];
  const docIndicators = ['review', 'document', 'feedback', 'proposal', 'read'];
  
  let verdict = 'email';
  let confidence = 75;
  let reasoning = "This looks like information sharing that doesn't require everyone's calendar blocked.";
  let roast = "Ah yes, the classic 'this meeting could have been an email' meeting. A timeless tradition.";
  
  if (meetingIndicators.some(ind => lowerText.includes(ind))) {
    verdict = 'meeting';
    confidence = 70;
    reasoning = 'This appears to require real-time discussion and collaboration.';
    roast = "Fine, this one actually needs a meeting. But I'm watching you. 👀";
  } else if (slackIndicators.some(ind => lowerText.includes(ind))) {
    verdict = 'slack';
    confidence = 80;
    reasoning = "This seems like a quick sync that could happen asynchronously.";
    roast = "A 30-minute meeting for a 2-minute Slack thread. We've all been there.";
  } else if (docIndicators.some(ind => lowerText.includes(ind))) {
    verdict = 'doc';
    confidence = 72;
    reasoning = "Reading and feedback is better done async in a shared document.";
    roast = "Nothing says 'productive meeting' like watching people read in real-time.";
  }
  
  // Check for red flags
  const attendeeMatch = lowerText.match(/(\d+)\s*(people|attendees|participants)/);
  if (attendeeMatch && parseInt(attendeeMatch[1]) > 8) {
    confidence = Math.min(confidence + 10, 95);
    roast = `${attendeeMatch[1]} people? That's not a meeting, that's a TED talk without the interesting parts.`;
  }
  
  if (lowerText.includes('entire team') || lowerText.includes('all hands') || lowerText.includes('everyone')) {
    roast = "Inviting everyone to ensure no one feels left out... of being bored.";
  }
  
  return {
    verdict,
    confidence,
    reasoning,
    suggestions: [
      verdict !== 'meeting' ? 'Consider sending a summary email instead with a deadline for questions' : 'Have a clear agenda with time-boxed items',
      'Share any prep materials 24 hours in advance',
      verdict === 'meeting' ? 'Keep it under 30 minutes if possible' : 'Use async tools for updates, save meetings for decisions',
    ],
    roast,
  };
}
