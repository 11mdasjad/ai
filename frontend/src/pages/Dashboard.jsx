import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, Trash2, Eye, Plus } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [stats, setStats] = useState({ total: 0, aiDetected: 0, humanContent: 0 });
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('Admin');

  useEffect(() => {
    // Check authentication
    const authToken = localStorage.getItem('authToken');
    if (!authToken) {
      navigate('/signin');
      return;
    }

    // Get user name from localStorage
    const userEmail = localStorage.getItem('userEmail') || 'Admin User';
    setUserName(userEmail.split('@')[0].charAt(0).toUpperCase() + userEmail.split('@')[0].slice(1));

    // Load reports from localStorage
    setTimeout(() => {
      const storedReports = JSON.parse(localStorage.getItem('analysisReports') || '[]');
      setReports(storedReports);

      // Calculate stats
      const totalAnalyses = storedReports.length;
      const aiDetectedCount = storedReports.filter((r) => r.aiScorePercentage > 50).length;
      const humanContentCount = storedReports.filter((r) => r.aiScorePercentage <= 50).length;

      setStats({
        total: totalAnalyses,
        aiDetected: aiDetectedCount,
        humanContent: humanContentCount,
      });

      setLoading(false);
    }, 500);
  }, [navigate]);

  const handleViewReport = (report) => {
    localStorage.setItem('currentReport', JSON.stringify(report));
    navigate('/results');
  };

  const handleDeleteReport = (reportId) => {
    const updatedReports = reports.filter((r) => r.id !== reportId);
    setReports(updatedReports);
    localStorage.setItem('analysisReports', JSON.stringify(updatedReports));

    // Recalculate stats
    const totalAnalyses = updatedReports.length;
    const aiDetectedCount = updatedReports.filter((r) => r.aiScorePercentage > 50).length;
    const humanContentCount = updatedReports.filter((r) => r.aiScorePercentage <= 50).length;

    setStats({
      total: totalAnalyses,
      aiDetected: aiDetectedCount,
      humanContent: humanContentCount,
    });
  };

  const handleExportReport = (report) => {
    const dataStr = JSON.stringify(report, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${report.fileName}-analysis.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userEmail');
    navigate('/signin');
  };

  const getRiskLevel = (aiScore) => {
    if (aiScore > 70) return { level: 'High Risk', color: '#ef4444', bgColor: 'rgba(239, 68, 68, 0.1)' };
    if (aiScore > 40) return { level: 'Medium Risk', color: '#f59e0b', bgColor: 'rgba(245, 158, 11, 0.1)' };
    return { level: 'Low Risk', color: '#10b981', bgColor: 'rgba(16, 185, 129, 0.1)' };
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className='dashboard-page'>
      {/* Header */}
      <div className='dashboard-header'>
        <motion.div
          className='header-content'
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className='header-left'>
            <h1>Welcome back, {userName}! 👋</h1>
            <p className='header-subtitle'>Your analysis dashboard and report history</p>
          </div>
          <div className='header-actions'>
            <button className='btn btn-primary' onClick={() => navigate('/upload')}>
              <Plus size={18} /> New Analysis
            </button>
            <button className='btn btn-outline' onClick={handleLogout}>
              Logout
            </button>
          </div>
        </motion.div>
      </div>

      {/* Stats Section */}
      <motion.div
        className='dashboard-stats'
        variants={containerVariants}
        initial='hidden'
        animate='visible'
      >
        <motion.div className='stat-card' variants={itemVariants}>
          <div className='stat-icon' style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)' }}>
            📊
          </div>
          <div className='stat-content'>
            <p className='stat-label'>Total Analyses</p>
            <h3 className='stat-value'>{stats.total}</h3>
          </div>
        </motion.div>

        <motion.div className='stat-card' variants={itemVariants}>
          <div className='stat-icon' style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
            🤖
          </div>
          <div className='stat-content'>
            <p className='stat-label'>AI Detected</p>
            <h3 className='stat-value' style={{ color: '#ef4444' }}>
              {stats.aiDetected}
            </h3>
          </div>
        </motion.div>

        <motion.div className='stat-card' variants={itemVariants}>
          <div className='stat-icon' style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)' }}>
            👤
          </div>
          <div className='stat-content'>
            <p className='stat-label'>Human Content</p>
            <h3 className='stat-value' style={{ color: '#10b981' }}>
              {stats.humanContent}
            </h3>
          </div>
        </motion.div>
      </motion.div>

      {/* Reports Section */}
      <motion.div
        className='dashboard-section'
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div className='section-header'>
          <h2>📋 Recent Analysis Reports</h2>
          {reports.length > 0 && <p className='section-count'>{reports.length} report(s)</p>}
        </div>

        {loading ? (
          <div className='loading-state'>
            <p>⏳ Loading your reports...</p>
          </div>
        ) : reports.length === 0 ? (
          <motion.div className='empty-state' variants={itemVariants}>
            <div className='empty-icon'>📭</div>
            <h3>No analyses yet</h3>
            <p>Start by uploading a document for AI detection analysis</p>
            <button className='btn btn-primary' onClick={() => navigate('/upload')}>
              Upload Document
            </button>
          </motion.div>
        ) : (
          <motion.div className='reports-grid' variants={containerVariants} initial='hidden' animate='visible'>
            {reports.map((report, index) => {
              const riskData = getRiskLevel(report.aiScorePercentage);
              return (
                <motion.div key={report.id || index} className='report-card' variants={itemVariants}>
                  <div className='report-header'>
                    <div className='report-info'>
                      <h3 className='report-name'>{report.fileName}</h3>
                      <p className='report-date'>{new Date(report.timestamp).toLocaleDateString()}</p>
                    </div>
                    <div
                      className='report-risk-badge'
                      style={{ backgroundColor: riskData.bgColor, borderLeft: `3px solid ${riskData.color}` }}
                    >
                      <span style={{ color: riskData.color, fontWeight: '600' }}>{riskData.level}</span>
                    </div>
                  </div>

                  <div className='report-score'>
                    <div className='score-item'>
                      <span className='score-label'>AI Score</span>
                      <span className='score-value' style={{ color: riskData.color }}>
                        {report.aiScorePercentage}%
                      </span>
                    </div>
                    <div className='score-bar'>
                      <motion.div
                        className='score-fill'
                        style={{ backgroundColor: riskData.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${report.aiScorePercentage}%` }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                      />
                    </div>
                  </div>

                  <div className='report-meta'>
                    <span>📄 {report.segments?.length || 1} segment(s)</span>
                    <span>📝 {report.fileSize || 'N/A'}</span>
                  </div>

                  <div className='report-actions'>
                    <button
                      className='action-btn view-btn'
                      title='View Report'
                      onClick={() => handleViewReport(report)}
                    >
                      <Eye size={18} /> View
                    </button>
                    <button
                      className='action-btn export-btn'
                      title='Export Report'
                      onClick={() => handleExportReport(report)}
                    >
                      <Download size={18} /> Export
                    </button>
                    <button
                      className='action-btn delete-btn'
                      title='Delete Report'
                      onClick={() => handleDeleteReport(report.id)}
                    >
                      <Trash2 size={18} /> Delete
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
