const detectAIContent = (text) => {
  if (!text) return { aiScore: 0, humanScore: 100, details: [] };

  const sentences = text
    .split(/[.?!]\s+/)
    .filter((s) => s.trim().length > 0)
    .map((s, i) => ({ id: i + 1, text: s.trim() }));

  const aiBuzzwords = [
    'generative', 'neural', 'deep learning', 'algorithm', 'models',
    'predictive', 'AI', 'automation', 'data-driven', 'optimization', 'robust',
  ];

  let aiCount = 0;
  const details = sentences.map((sentence) => {
    const lower = sentence.text.toLowerCase();
    const rawScore = aiBuzzwords.reduce(
      (acc, token) => acc + (lower.includes(token) ? 20 : 0),
      0,
    );

    const score = Math.min(100, rawScore + Math.round(Math.random() * 20));
    const aiProbability = Math.round(score / 10) / 10;

    if (score >= 50) aiCount += 1;

    return {
      ...sentence,
      aiProbability,
      aiLabel: score >= 50 ? 'AI-like' : 'Human-like',
    };
  });

  const aiScore = Math.min(100, Math.round((aiCount / Math.max(1, sentences.length)) * 100));

  return {
    aiScore,
    humanScore: 100 - aiScore,
    summary: `Estimated ${aiScore}% AI content, ${100 - aiScore}% human content`,
    details,
  };
};

module.exports = { detectAIContent };
