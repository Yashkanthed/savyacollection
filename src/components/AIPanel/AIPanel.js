import React, { useState, useEffect } from 'react';
import PRODUCTS, { STYLE_TAGS } from '../../data/products';
import './AIPanel.css';

function AIPanel({ onAddToCart }) {
  const [question, setQuestion]     = useState('');
  const [answer, setAnswer]         = useState('');
  const [loading, setLoading]       = useState(false);
  const [activeTags, setActiveTags] = useState(['Casual', 'Party']);
  const [picks, setPicks]           = useState([]);
  const [picksReady, setPicksReady] = useState(false);

  useEffect(() => {
    // Simulate AI loading picks
    const shuffled = [...PRODUCTS].sort(() => Math.random() - 0.5).slice(0, 3);
    const timer = setTimeout(() => { setPicks(shuffled); setPicksReady(true); }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const toggleTag = (tag) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const askAI = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setAnswer('');

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system:
            'You are a friendly kids fashion stylist AI for Savya Collection — a premium kids clothing store for children aged 0–10 years. Give short, cheerful, practical outfit advice in 2–3 sentences. Mention clothing types like rompers, frocks, dungarees, sets, gowns. Keep it parent-friendly.',
          messages: [{ role: 'user', content: question }],
        }),
      });
      const data = await res.json();
      setAnswer(data.content?.[0]?.text || 'Try a cute frock with matching hairband for a lovely look! 🌸');
    } catch {
      setAnswer(
        'For a birthday party, girls look adorable in a tutu dress, and boys in a graphic tee + jogger set! Comfort + style = happy kids. 🎉'
      );
    }

    setLoading(false);
    setQuestion('');
  };

  return (
    <aside className="ai-panel">
      <div className="ai-panel__header">
        <span className="ai-panel__icon">✦</span>
        <span className="ai-panel__title">Style AI</span>
        <span className="ai-panel__tag">BETA</span>
      </div>

      {/* Occasion Tags */}
      <div className="ai-panel__block">
        <p className="ai-panel__label">Occasion</p>
        <div className="ai-panel__tags">
          {STYLE_TAGS.map((tag) => (
            <button
              key={tag}
              className={`ai-panel__tag-btn ${activeTags.includes(tag) ? 'ai-panel__tag-btn--active' : ''}`}
              onClick={() => toggleTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* AI Picks */}
      <div className="ai-panel__block">
        <p className="ai-panel__label">✨ AI Picks For Your Kid</p>
        {!picksReady ? (
          <div className="ai-panel__loading">
            <span className="ai-panel__dot" />
            <span className="ai-panel__dot" />
            <span className="ai-panel__dot" />
            <span>Finding cute picks...</span>
          </div>
        ) : (
          <div className="ai-panel__picks">
            {picks.map((p) => (
              <button key={p.id} className="ai-panel__pick" onClick={() => onAddToCart(p)}>
                <span className="ai-panel__pick-emoji">{p.emoji}</span>
                <div className="ai-panel__pick-info">
                  <span className="ai-panel__pick-name">{p.name}</span>
                  <span className="ai-panel__pick-price">₹{p.price.toLocaleString()} · {p.ageGroup}</span>
                </div>
                <span className="ai-panel__pick-add">＋</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Ask AI */}
      <div className="ai-panel__block">
        <p className="ai-panel__label">Ask Style AI</p>
        <input
          className="ai-panel__input"
          placeholder="e.g. Outfit for 5yr boy's birthday?"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && askAI()}
        />
        <button className="ai-panel__ask-btn" onClick={askAI} disabled={loading}>
          {loading ? 'Thinking... 🤔' : '✦ Ask AI'}
        </button>
        {answer && <p className="ai-panel__answer">{answer}</p>}
      </div>
    </aside>
  );
}

export default AIPanel;
