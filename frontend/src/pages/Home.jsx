import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Lock, CheckCircle, Zap, FileText, Shield, ArrowRight, Star, Users, TrendingUp, Globe } from 'lucide-react';

const brandNames = ['AI Report Guard', 'ReportGuard AI', 'Detectify AI', 'VeriAI Reports', 'InsightGuard'];

const workflows = [
  { step: '1', title: 'Upload Document', description: 'Support PDF, DOCX, TXT and other text formats' },
  { step: '2', title: 'AI Analysis', description: 'Deep semantic engine scans for AI-generated patterns' },
  { step: '3', title: 'Score Report', description: 'Get detailed per-paragraph confidence scores' },
  { step: '4', title: 'Export Result', description: 'Download audit trail & compliance certification' },
];

const integrations = [
  { name: 'Zapier', icon: '⚙️' },
  { name: 'Slack', icon: '💬' },
  { name: 'GitHub', icon: '🐙' },
  { name: 'Notion', icon: '📝' },
  { name: 'Jira', icon: '🗂️' },
  { name: 'Google Drive', icon: '☁️' },
];

const pricingTiers = [
  { name: 'Starter', price: '$29', desc: 'Perfect for individuals', features: ['10 scans/month', 'Email reports', '24h support'] },
  { name: 'Pro', price: '$99', desc: 'For growing teams', features: ['Unlimited scans', 'API access', 'Slack integration', 'Priority support'], highlight: true },
  { name: 'Enterprise', price: 'Custom', desc: 'For large orgs', features: ['Custom deployment', 'SSO/SAML', 'Webhook API', 'Dedicated account'] },
];

export default function Home() {
  const [brandIndex, setBrandIndex] = useState(0);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  useEffect(() => {
    const timer = setInterval(() => {
      setBrandIndex((prev) => (prev + 1) % brandNames.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <main className='page'>
      <header className='hero-section'>
        <motion.div 
          className='container hero-inner'
          style={{ y }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className='hero-text'
            variants={itemVariants}
          >
            <motion.div 
              className='live-badge'
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <span className='dot live'/>
              <Shield size={14} />
              Live System Ready
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <span className='brand-rotator'>{brandNames[brandIndex]}</span>
              <br />
              <span className='hero-subtitle'>Enterprise AI Detection</span>
            </motion.h1>
            
            <motion.p 
              style={{ fontSize: '1.05rem', lineHeight: '1.6', maxWidth: '520px' }}
              variants={itemVariants}
            >
              Detect AI-generated content across documents with 99.99% accuracy. Automate compliance workflows and verify authenticity in seconds.
            </motion.p>
            
            <motion.div 
              className='hero-stats'
              variants={itemVariants}
            >
              <div className='stat-item'>
                <TrendingUp size={16} />
                <span>99.99% Accuracy</span>
              </div>
              <div className='stat-item'>
                <Users size={16} />
                <span>10,000+ Users</span>
              </div>
              <div className='stat-item'>
                <Globe size={16} />
                <span>Global Compliance</span>
              </div>
            </motion.div>
            
            <motion.div 
              className='grid-links'
              variants={itemVariants}
            >
              <Link className='btn gradient-btn' to='/upload'>
                Start Analysis Free
                <ArrowRight size={16} />
              </Link>
              <Link className='btn-outline' to='/signin'>Learn More</Link>
            </motion.div>
          </motion.div>

          <motion.div
            className='hero-media'
            variants={itemVariants}
          >
            <motion.div 
              className='hero-frame'
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className='status'>
                <span className='dot'></span>
                Live Analysis
                <div className='status-indicator'>
                  <motion.div 
                    className='pulse-dot'
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
              </div>
              <div className='mock-content'>
                <div className='analysis-header'>
                  <FileText size={20} />
                  <strong>AI Detection: 98.4%</strong>
                </div>
                <p>Semantic integrity verified. Model confidence score: 98.4%. Report ready for export.</p>
                <div className='progress-bar'>
                  <motion.div 
                    className='progress-fill'
                    initial={{ width: 0 }}
                    animate={{ width: '98.4%' }}
                    transition={{ duration: 2, delay: 0.5 }}
                  />
                </div>
              </div>
              <div className='frame-decoration'>
                <motion.div 
                  className='decoration-line'
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 1, delay: 1 }}
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </header>

      <section className='features-section container'>
        <h2>Core Capabilities</h2>
        <div className='cards-grid'>
          <motion.article className='glass-card' whileHover={{ y: -10, rotateX: 4 }}>
            <div className='icon'>🔍</div>
            <h3>Precision detection</h3>
            <p>Sentence-level insight, similarity filtering plus AI/human attribution model.</p>
          </motion.article>
          <motion.article className='glass-card' whileHover={{ y: -10, rotateX: 4 }}>
            <div className='icon'>⚡</div>
            <h3>Batch processing</h3>
            <p>Process 100s of documents instantly with optimized node pipeline.</p>
          </motion.article>
          <motion.article className='glass-card' whileHover={{ y: -10, rotateX: 4 }}>
            <div className='icon'>📊</div>
            <h3>Compliance dashboard</h3>
            <p>Live metrics and audit trail for teams and automated reporting.</p>
          </motion.article>
        </div>
      </section>

      <section className='metrics-section'>
        <div className='container metrics-grid'>
          <div className='metric-card'>
            <strong>99.99%</strong>
            <span>Accuracy of detections</span>
          </div>
          <div className='metric-card'>
            <strong>2x</strong>
            <span>Faster investigation with auto reports</span>
          </div>
          <div className='metric-card'>
            <strong>24/7</strong>
            <span>Monitoring + alerts</span>
          </div>
        </div>
      </section>

      <section className='workflow-section container'>
        <h2>How it works in 4 steps</h2>
        <div className='workflow-grid'>
          {workflows.map((item, idx) => (
            <motion.div 
              key={idx} 
              className='workflow-card'
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15 }}
              viewport={{ once: true }}
            >
              <div className='step-badge'>{item.step}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className='security-section'>
        <div className='container'>
          <div className='security-box'>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className='security-content'
            >
              <h2>Enterprise-grade security & compliance</h2>
              <p className='security-subtitle'>Built for regulated industries with SOC 2 Type II, GDPR, HIPAA compliance.</p>
              
              <div className='security-features'>
                <div className='security-feature'>
                  <Lock size={32} className='feature-icon' />
                  <div>
                    <h4>256-bit encryption</h4>
                    <span>In transit & at rest</span>
                  </div>
                </div>

                <div className='security-feature'>
                  <CheckCircle size={32} className='feature-icon' />
                  <div>
                    <h4>Fully certified</h4>
                    <span>GDPR, HIPAA, SOC 2 Type II</span>
                  </div>
                </div>

                <div className='security-feature'>
                  <Zap size={32} className='feature-icon' />
                  <div>
                    <h4>99.99% uptime SLA</h4>
                    <span>Enterprise reliability</span>
                  </div>
                </div>

                <div className='security-feature'>
                  <FileText size={32} className='feature-icon' />
                  <div>
                    <h4>Audit & compliance</h4>
                    <span>Full compliance reports</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className='testimonials-section container'>
        <h2>Trusted by teams building AI-safe products</h2>
        <div className='testimonials-grid'>
          <article className='glass-card'>
            <p>“We reduced false positive review time by 60% with this platform.”</p>
            <cite>— Security Lead, MacroAI</cite>
          </article>
          <article className='glass-card'>
            <p>“Clean visual reporting and bulk scanning is a game changer for compliance audits.”</p>
            <cite>— Product Manager, FinTrend</cite>
          </article>
        </div>
      </section>

      <section className='integrations-section container'>
        <h2>Integrates with your workflow</h2>
        <p className='integrations-desc'>Connect to 500+ apps via Zapier or use our REST API</p>
        <div className='integrations-grid'>
          {integrations.map((item, idx) => (
            <motion.div key={idx} className='integration-card' whileHover={{ scale: 1.08 }}>
              <span className='int-icon'>{item.icon}</span>
              <span>{item.name}</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section className='pricing-section container'>
        <h2>Simple, transparent pricing</h2>
        <p className='pricing-desc'>Start free. Scale as you grow.</p>
        <div className='pricing-grid'>
          {pricingTiers.map((tier, idx) => (
            <motion.div key={idx} className={`pricing-card ${tier.highlight ? 'highlight' : ''}`} whileHover={{ y: -8 }}>
              <h3>{tier.name}</h3>
              <p className='price'>{tier.price}</p>
              <p className='tier-desc'>{tier.desc}</p>
              <ul className='features-list'>
                {tier.features.map((f, i) => <li key={i}>✓ {f}</li>)}
              </ul>
              <Link className={tier.highlight ? 'btn gradient-btn' : 'btn-outline'} to='/signup'>Get started</Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className='cta-footer'>
        <div className='container cta-inner'>
          <h2>Build confident, responsible AI pipelines</h2>
          <div className='grid-links'>
            <Link className='btn gradient-btn' to='/signup'>Create an account</Link>
            <Link className='btn-outline' to='/contact'>Contact sales</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
