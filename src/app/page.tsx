'use client';

import { useState } from 'react';

type Verdict = 'meeting' | 'email' | 'slack' | 'doc' | null;

interface AnalysisResult {
  verdict: Verdict;
  confidence: number;
  reasoning: string;
  suggestions: string[];
  roast?: string;
}

export default function Home() {
  const [meetingText, setMeetingText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [copied, setCopied] = useState(false);

  const analyzeInvite = async () => {
    if (!meetingText.trim()) return;
    
    setIsAnalyzing(true);
    setResult(null);
    
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: meetingText }),
      });
      
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getVerdictEmoji = (verdict: Verdict) => {
    switch (verdict) {
      case 'meeting': return '✅';
      case 'email': return '📧';
      case 'slack': return '💬';
      case 'doc': return '📄';
      default: return '🤔';
    }
  };

  const getVerdictText = (verdict: Verdict) => {
    switch (verdict) {
      case 'meeting': return 'Yes, this should be a meeting';
      case 'email': return 'This could be an email';
      case 'slack': return 'This could be a Slack message';
      case 'doc': return 'This could be a shared doc';
      default: return 'Unable to determine';
    }
  };

  const getVerdictColor = (verdict: Verdict) => {
    switch (verdict) {
      case 'meeting': return 'bg-green-500';
      case 'email': return 'bg-yellow-500';
      case 'slack': return 'bg-purple-500';
      case 'doc': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const shareResult = () => {
    if (!result) return;
    const text = `🗓️ Meeting Analysis:\n\n${getVerdictEmoji(result.verdict)} ${getVerdictText(result.verdict)}\n\n"${result.roast}"\n\nAnalyze your meetings at meetingornot.dev`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Meeting or Not?
          </h1>
          <p className="text-xl text-slate-300">
            Paste your meeting invite. Find out if it should actually be a meeting.
          </p>
          <p className="text-sm text-slate-500 mt-2">
            (Spoiler: It&apos;s probably an email)
          </p>
        </div>

        {/* Input Form */}
        <div className="bg-slate-800/50 rounded-2xl p-6 backdrop-blur-sm border border-slate-700">
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Paste your meeting invite or agenda:
          </label>
          <textarea
            value={meetingText}
            onChange={(e) => setMeetingText(e.target.value)}
            placeholder="Meeting: Weekly Status Update&#10;Time: Every Monday 9am-10am&#10;Attendees: Entire team (15 people)&#10;Agenda: Share what everyone worked on last week..."
            className="w-full h-48 bg-slate-900 border border-slate-600 rounded-xl p-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
          />
          <button
            onClick={analyzeInvite}
            disabled={isAnalyzing || !meetingText.trim()}
            className="mt-4 w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-slate-600 disabled:to-slate-600 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
          >
            {isAnalyzing ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Analyzing...
              </>
            ) : (
              <>
                🔍 Analyze This Meeting
              </>
            )}
          </button>
        </div>

        {/* Results */}
        {result && (
          <div className="mt-8 space-y-6 animate-fade-in">
            {/* Verdict Card */}
            <div className={`rounded-2xl p-8 ${getVerdictColor(result.verdict)} bg-opacity-20 border border-opacity-30 ${getVerdictColor(result.verdict).replace('bg-', 'border-')}`}>
              <div className="text-center">
                <div className="text-6xl mb-4">{getVerdictEmoji(result.verdict)}</div>
                <h2 className="text-3xl font-bold mb-2">{getVerdictText(result.verdict)}</h2>
                <div className="inline-block bg-slate-800/50 rounded-full px-4 py-1 text-sm">
                  {result.confidence}% confidence
                </div>
              </div>
            </div>

            {/* Roast */}
            {result.roast && (
              <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
                <h3 className="text-sm font-medium text-slate-400 mb-2">🔥 The Verdict</h3>
                <p className="text-lg italic text-slate-200">&ldquo;{result.roast}&rdquo;</p>
              </div>
            )}

            {/* Reasoning */}
            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
              <h3 className="text-sm font-medium text-slate-400 mb-2">💭 Reasoning</h3>
              <p className="text-slate-200">{result.reasoning}</p>
            </div>

            {/* Suggestions */}
            {result.suggestions.length > 0 && (
              <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700">
                <h3 className="text-sm font-medium text-slate-400 mb-3">💡 Suggestions</h3>
                <ul className="space-y-2">
                  {result.suggestions.map((suggestion, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-200">
                      <span className="text-purple-400">•</span>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Share Button */}
            <button
              onClick={shareResult}
              className="w-full bg-slate-700 hover:bg-slate-600 text-white font-medium py-3 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
            >
              {copied ? '✓ Copied!' : '📋 Copy Result to Share'}
            </button>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 text-center text-slate-500 text-sm">
          <p>Built by <a href="https://x.com/HenryTheGreatAI" className="text-purple-400 hover:underline">Henry the Great</a> 🗿</p>
          <p className="mt-1">Because 90% of meetings should be emails</p>
        </footer>
      </div>
    </main>
  );
}
