import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Upload() {
  const [file, setFile] = useState(null);
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
  const ALLOWED_TYPES = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain', 'application/msword'];

  const validateFile = (selectedFile) => {
    if (!selectedFile) return { valid: false, error: 'No file selected' };
    if (selectedFile.size > MAX_FILE_SIZE) return { valid: false, error: `File too large (max ${MAX_FILE_SIZE / 1024 / 1024}MB)` };
    if (!ALLOWED_TYPES.includes(selectedFile.type)) return { valid: false, error: 'Invalid file type. Allowed: PDF, DOCX, DOC, TXT' };
    return { valid: true };
  };

  const handleFileInput = (e) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    const validation = validateFile(selectedFile);
    if (!validation.valid) {
      setMessage('❌ ' + validation.error);
      return;
    }

    setFile(selectedFile);
    setText('');
    setMessage('');
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const selectedFile = e.dataTransfer.files[0];
      const validation = validateFile(selectedFile);
      if (!validation.valid) {
        setMessage('❌ ' + validation.error);
        return;
      }
      setFile(selectedFile);
      setText('');
      setMessage('');
    }
  };

  const handleDropZoneClick = () => {
    document.getElementById('fileInput')?.click();
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      let result;
      if (file) {
        const formData = new FormData();
        formData.append('file', file);

        setMessage(`⏳ Processing "${file.name}"...`);
        
        const resp = await fetch('http://localhost:4000/api/upload', {
          method: 'POST',
          body: formData,
        });
        result = await resp.json();

        if (!resp.ok) throw new Error(result.error || 'Upload failed');
      } else if (text.trim()) {
        if (text.trim().length < 50) {
          setMessage('❌ Please enter at least 50 characters for analysis.');
          setLoading(false);
          return;
        }

        setMessage('⏳ Analyzing text content...');
        
        const resp = await fetch('http://localhost:4000/api/analyze-text', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text }),
        });

        result = await resp.json();
        if (!resp.ok) throw new Error(result.error || 'Analysis failed');
        result = { filename: 'Manual text analysis', text, report: result.report };
      } else {
        setMessage('⚠️ Please upload a file or paste text to analyze.');
        setLoading(false);
        return;
      }

      setMessage('✅ Analysis complete! Redirecting to results...');

      const storedHistory = JSON.parse(localStorage.getItem('reportHistory') || '[]');
      const item = {
        id: Date.now(),
        filename: result.filename,
        date: new Date().toLocaleString(),
        summary: result.report.summary,
        aiScore: result.report.aiScore,
        humanScore: result.report.humanScore,
        text: result.text,
        report: result.report,
      };
      localStorage.setItem('reportHistory', JSON.stringify([item, ...storedHistory]));
      localStorage.setItem('latestReport', JSON.stringify(item));

      setTimeout(() => {
        window.location.href = '/results';
      }, 1000);
    } catch (error) {
      setMessage('❌ ' + (error.message || 'Something went wrong. Please try again.'));
      setLoading(false);
    }
  };

  return (
    <main className='page'>
      <div className='container upload-hero'>
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1>Submit Content for AI Analysis</h1>
          <p className='upload-subtitle'>Upload documents or paste text to instantly detect AI-generated content with enterprise-grade accuracy.</p>
        </motion.div>
      </div>

      <div className='container upload-form-wrapper'>
        <motion.form onSubmit={handleSubmit} className='upload-form' initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}>
          
          {/* File Upload Section */}
          <div className='form-section'>
            <label className='section-label'>📄 Upload or Drag File</label>
            <div 
              className={`drop-zone ${dragActive ? 'active' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={handleDropZoneClick}
            >
              <input 
                type='file' 
                id='fileInput'
                accept='.pdf,.docx,.txt,.doc' 
                onChange={handleFileInput}
                className='file-input'
              />
              {file ? (
                <div className='file-selected'>
                  <span className='file-icon'>✓</span>
                  <p className='file-name'>{file.name}</p>
                  <p className='file-size'>{(file.size / 1024).toFixed(1)} KB</p>
                  <span className='change-file'>Change file</span>
                </div>
              ) : (
                <div>
                  <span className='drop-icon'>⬆️</span>
                  <p className='drop-text'>Drag & drop your file here</p>
                  <p className='drop-hint'>or click to browse</p>
                  <p className='file-types'>PDF, DOCX, DOC, TXT (Max 10 MB)</p>
                </div>
              )}
            </div>
          </div>

          <div className='divider'>
            <span>OR</span>
          </div>

          {/* Text Input Section */}
          <div className='form-section'>
            <label className='section-label'>📝 Paste Content Directly</label>
            <textarea 
              value={text} 
              onChange={(e) => {
                setText(e.target.value);
                if (e.target.value.trim()) setFile(null);
              }} 
              rows={6} 
              placeholder='Paste your content here. Enter minimum 50 characters for analysis.' 
              className='content-input'
            />
            {text && <p className='char-count'>{text.length} characters</p>}
          </div>

          {/* Message Display */}
          {message && (
            <motion.div 
              className={`alert ${message.includes('❌') ? 'alert-error' : 'alert-info'}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {message}
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className='button-group'>
            <button 
              type='submit' 
              className='btn gradient-btn'
              disabled={loading}
            >
              {loading ? '⏳ Analyzing...' : '🔍 Analyze Now'}
            </button>
            <Link to='/' className='btn btn-outline'>← Back to Home</Link>
          </div>
        </motion.form>

        {/* Info Cards */}
        <motion.div 
          className='upload-info'
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className='info-card'>
            <span className='info-icon'>⚡</span>
            <h4>Instant Results</h4>
            <p>Get detailed AI detection scores within seconds, not minutes.</p>
          </div>
          <div className='info-card'>
            <span className='info-icon'>🔒</span>
            <h4>Privacy Protected</h4>
            <p>Your documents are analyzed securely and never stored on our servers.</p>
          </div>
          <div className='info-card'>
            <span className='info-icon'>📊</span>
            <h4>Detailed Reports</h4>
            <p>Get sentence-level scoring, confidence metrics, and export-ready documents.</p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
