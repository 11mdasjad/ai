import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Download, FileText, Calendar, BarChart3, AlertTriangle, CheckCircle, XCircle, TrendingUp, Eye, Share2 } from 'lucide-react';

export default function Results() {
  const [report, setReport] = useState(null);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('latestReport');
    if (stored) setReport(JSON.parse(stored));
  }, []);

  const getRiskLevel = (score) => {
    if (score >= 80) return { level: 'Critical', color: '#ef4444', bgColor: 'rgba(239, 68, 68, 0.1)', icon: XCircle, description: 'Strong AI indicators detected' };
    if (score >= 60) return { level: 'High', color: '#f97316', bgColor: 'rgba(249, 115, 22, 0.1)', icon: AlertTriangle, description: 'Significant AI content found' };
    if (score >= 40) return { level: 'Medium', color: '#eab308', bgColor: 'rgba(234, 179, 8, 0.1)', icon: AlertTriangle, description: 'Moderate AI influence detected' };
    return { level: 'Low', color: '#22c55e', bgColor: 'rgba(34, 197, 94, 0.1)', icon: CheckCircle, description: 'Primarily human-written content' };
  };

  const downloadJson = async () => {
    if (!report) return;
    setIsExporting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate processing
      const data = JSON.stringify(report, null, 2);
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ai-detection-report-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setIsExporting(false);
    }
  };

  const downloadCSV = async () => {
    if (!report?.report?.details) return;
    setIsExporting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate processing
      const headers = ['Classification', 'Confidence', 'Content'];
      const rows = report.report.details.map(item => [
        item.aiLabel === 'AI-like' ? 'AI-Generated' : 'Human-Written',
        Math.round(item.aiProbability * 100) + '%',
        '"' + item.text.replace(/"/g, '""') + '"',
      ]);
      const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ai-detection-analysis-${Date.now()}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setIsExporting(false);
    }
  };

  if (!report) {
    return (
      <main className='page container'>
        <motion.div 
          className='empty-state'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className='empty-icon'>📋</div>
          <h2>No Results Available</h2>
          <p>Start by uploading a document or pasting text to analyze.</p>
          <Link to='/upload' className='btn gradient-btn'>Go to Upload</Link>
        </motion.div>
      </main>
    );
  }

  const riskData = getRiskLevel(report.aiScore);
  const RiskIcon = riskData.icon;
  const aiSentences = report.report?.details?.filter(item => item.aiLabel === 'AI-like') || [];
  const humanSentences = report.report?.details?.filter(item => item.aiLabel === 'Human') || [];

  return (
    <main className='page'>
      {/* Hero Section */}
      <div className='results-hero'>
        <div className='container'>
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1>Analysis Report Complete</h1>
            <p className='results-subtitle'>Comprehensive AI detection results with detailed insights</p>
          </motion.div>
        </div>
      </div>

      <div className='container results-wrapper'>
        {/* Risk Assessment Card */}
        <motion.div 
          className='risk-card'
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className='risk-indicator' style={{ borderColor: riskData.color, backgroundColor: riskData.bgColor }}>
            <RiskIcon size={32} color={riskData.color} />
            <div className='risk-score'>{report.aiScore}%</div>
            <div className='risk-label' style={{ color: riskData.color }}>{riskData.level} Risk</div>
          </div>
          <div className='risk-content'>
            <h3>AI Detection Assessment</h3>
            <p>{riskData.description}. {report.aiScore >= 50 ? 'Review the detailed analysis below for specific AI-generated sections.' : 'This content appears to be primarily human-authored.'}</p>
          </div>
        </motion.div>

        {/* Quick Stats Grid */}
        <motion.div 
          className='stats-grid'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className='stat-card'>
            <div className='stat-icon'>
              <BarChart3 size={24} color={riskData.color} />
            </div>
            <div className='stat-content'>
              <div className='stat-value'>{report.aiScore}%</div>
              <div className='stat-label'>AI Content</div>
            </div>
          </div>
          <div className='stat-card'>
            <div className='stat-icon'>
              <CheckCircle size={24} color="#22c55e" />
            </div>
            <div className='stat-content'>
              <div className='stat-value'>{report.humanScore}%</div>
              <div className='stat-label'>Human Content</div>
            </div>
          </div>
          <div className='stat-card'>
            <div className='stat-icon'>
              <FileText size={24} color="#60a5fa" />
            </div>
            <div className='stat-content'>
              <div className='stat-value'>{report.report?.details?.length || 0}</div>
              <div className='stat-label'>Total Sentences</div>
            </div>
          </div>
          <div className='stat-card'>
            <div className='stat-icon'>
              <TrendingUp size={24} color={riskData.color} />
            </div>
            <div className='stat-content'>
              <div className='stat-value'>{aiSentences.length}</div>
              <div className='stat-label'>AI Sentences</div>
            </div>
          </div>
        </motion.div>

        {/* Score Breakdown */}
        <motion.div 
          className='scores-section'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2>Score Breakdown</h2>
          <div className='scores-grid'>
            {/* AI Score */}
            <div className='score-card ai-score-card'>
              <div className='score-label'>AI-Generated Content</div>
              <div className='score-bar'>
                <motion.div 
                  className='score-fill ai-fill'
                  initial={{ width: 0 }}
                  animate={{ width: `${report.aiScore}%` }}
                  transition={{ duration: 1.2, ease: 'easeOut', delay: 0.4 }}
                />
              </div>
              <div className='score-value'>{report.aiScore}%</div>
            </div>

            {/* Human Score */}
            <div className='score-card human-score-card'>
              <div className='score-label'>Human-Written Content</div>
              <div className='score-bar'>
                <motion.div 
                  className='score-fill human-fill'
                  initial={{ width: 0 }}
                  animate={{ width: `${report.humanScore}%` }}
                  transition={{ duration: 1.2, ease: 'easeOut', delay: 0.4 }}
                />
              </div>
              <div className='score-value'>{report.humanScore}%</div>
            </div>
          </div>
        </motion.div>

        {/* Document Info */}
        <motion.div 
          className='document-info'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className='info-card'>
            <span className='info-icon'>📄</span>
            <div>
              <p className='info-label'>Document Name</p>
              <p className='info-value'>{report.filename}</p>
            </div>
          </div>
          <div className='info-card'>
            <span className='info-icon'>📅</span>
            <div>
              <p className='info-label'>Analysis Date</p>
              <p className='info-value'>{report.date}</p>
            </div>
          </div>
          <div className='info-card'>
            <span className='info-icon'>📊</span>
            <div>
              <p className='info-label'>Segments Analyzed</p>
              <p className='info-value'>{report.report?.details?.length || 0} sentences</p>
            </div>
          </div>
        </motion.div>

        {/* Detailed Analysis */}
        <motion.div 
          className='details-section'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2>Sentence-Level Analysis</h2>
          <div className='details-container'>
            {report.report?.details && report.report.details.length > 0 ? (
              report.report.details.map((item, idx) => (
                <motion.div 
                  key={item.id} 
                  className={`detail-entry ${item.aiLabel === 'AI-like' ? 'ai-entry' : 'human-entry'}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + idx * 0.05 }}
                >
                  <div className='entry-badge'>
                    <span className='badge-icon'>{item.aiLabel === 'AI-like' ? '🤖' : '👤'}</span>
                    <span className='badge-text'>{item.aiLabel === 'AI-like' ? 'AI-Generated' : 'Human'}</span>
                  </div>
                  <div className='entry-content'>
                    <p className='entry-text'>{item.text}</p>
                    <div className='entry-meta'>
                      <span className='confidence'>
                        Confidence: <strong>{Math.round(item.aiProbability * 100)}%</strong>
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <p className='no-details'>No detailed breakdown available.</p>
            )}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          className='action-buttons'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <button onClick={downloadJson} className='btn gradient-btn' disabled={isExporting}>
            {isExporting ? '⏳' : '📥'} {isExporting ? 'Exporting...' : 'Download JSON'}
          </button>
          <button onClick={downloadCSV} className='btn btn-outline' disabled={isExporting}>
            {isExporting ? '⏳' : '📊'} {isExporting ? 'Exporting...' : 'Export CSV'}
          </button>
          <button onClick={() => navigator.share?.({
            title: 'AI Detection Report',
            text: `Document analysis complete: ${report.aiScore}% AI content detected`,
            url: window.location.href
          })} className='btn btn-outline'>
            <Share2 size={16} style={{ marginRight: '0.5rem' }} />
            Share Report
          </button>
          <Link to='/upload' className='btn btn-outline'>
            ↻ Analyze Another
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
