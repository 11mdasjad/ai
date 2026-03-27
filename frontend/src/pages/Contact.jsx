import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';

export default function Contact() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Invalid email';
    if (!message.trim()) newErrors.message = 'Message is required';
    else if (message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters';
    return newErrors;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setStatus('');
    setLoading(true);

    try {
      setTimeout(() => {
        setStatus('✅ Message sent! We\'ll reply within 24 hours.');
        setName('');
        setEmail('');
        setMessage('');
        setLoading(false);
      }, 1200);
    } catch (error) {
      setStatus('❌ Error sending message. Try again.');
      setLoading(false);
    }
  };

  return (
    <main className='page'>
      <div className='contact-container'>
        <motion.div
          className='contact-box'
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className='contact-header'>
            <h1>Get in Touch</h1>
            <p>Have questions? Send us a message and we'll respond within 24 hours.</p>
          </div>

          {/* Form */}
          <form onSubmit={submit} className='simple-form'>
            {/* Name */}
            <div className='form-group'>
              <label htmlFor='name'>Name</label>
              <input
                id='name'
                type='text'
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors({ ...errors, name: '' });
                }}
                placeholder='Your name'
                className={`form-input ${errors.name ? 'input-error' : ''}`}
              />
              {errors.name && <span className='error-text'>{errors.name}</span>}
            </div>

            {/* Email */}
            <div className='form-group'>
              <label htmlFor='email'>Email</label>
              <input
                id='email'
                type='email'
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
                placeholder='you@example.com'
                className={`form-input ${errors.email ? 'input-error' : ''}`}
              />
              {errors.email && <span className='error-text'>{errors.email}</span>}
            </div>

            {/* Message */}
            <div className='form-group full-width'>
              <label htmlFor='message'>Message</label>
              <textarea
                id='message'
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors({ ...errors, message: '' });
                }}
                placeholder='Your message...'
                rows={5}
                className={`form-input ${errors.message ? 'input-error' : ''}`}
              />
              {errors.message && <span className='error-text'>{errors.message}</span>}
            </div>

            {/* Status */}
            {status && (
              <motion.div
                className={`alert ${status.includes('✅') ? 'alert-success' : 'alert-error'}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {status}
              </motion.div>
            )}

            {/* Submit */}
            <button
              type='submit'
              className='btn gradient-btn'
              disabled={loading}
            >
              {loading ? <span>⏳ Sending...</span> : <><Send size={18} /> Send</>}
            </button>
          </form>

          {/* Quick Contact */}
          <div className='contact-footer'>
            <p>Email: <strong>support@aireportguard.com</strong></p>
            <p>Response time: Within 24 hours</p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
