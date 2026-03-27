import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react';

export default function SignIn () {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Invalid email format';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters';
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
    setMessage('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('reportAuthToken', data.token);
        localStorage.setItem('reportUser', JSON.stringify(data.user));
        setMessage('✅ Signed in successfully. Redirecting...');
        setTimeout(() => (window.location.href = '/dashboard'), 1000);
      } else {
        setMessage('❌ ' + (data.error || 'Login failed. Please try again.'));
        setLoading(false);
      }
    } catch (error) {
      setMessage('❌ Connection error. Please try again.');
      setLoading(false);
    }
  };

  return (
    <main className='page'>
      {/* Hero Section */}
      <div className='auth-hero'>
        <div className='container'>
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1>Welcome Back</h1>
            <p className='auth-subtitle'>Sign in to access your AI detection dashboard and reports.</p>
          </motion.div>
        </div>
      </div>

      <div className='container auth-wrapper'>
        <motion.div
          className='auth-card'
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <form onSubmit={submit} className='auth-form'>
            {/* Email Field */}
            <div className='form-group'>
              <label htmlFor='email' className='form-label'>
                <Mail size={16} style={{ marginRight: 6 }} /> Email Address
              </label>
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

            {/* Password Field */}
            <div className='form-group'>
              <label htmlFor='password' className='form-label'>
                <Lock size={16} style={{ marginRight: 6 }} /> Password
              </label>
              <div className='password-wrapper'>
                <input
                  id='password'
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors({ ...errors, password: '' });
                  }}
                  placeholder='••••••••'
                  className={`form-input ${errors.password ? 'input-error' : ''}`}
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='password-toggle'
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <span className='error-text'>{errors.password}</span>}
            </div>

            {/* Message Display */}
            {message && (
              <motion.div
                className={`alert ${message.includes('✅') ? 'alert-success' : 'alert-error'}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {message}
              </motion.div>
            )}

            {/* Social Sign In */}
            <button
              type='button'
              className='btn social-btn google-btn'
              onClick={() => setMessage('⚠️ Google sign-in mock is not connected yet.')}
            >
              <span className='google-icon' aria-hidden='true'>
                <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 533.5 544.3' width='20' height='20'>
                  <path fill='#4285f4' d='M533.5 278.4c0-17.5-1.6-34.2-4.6-50.5H272.1v95.6h146.9c-6.3 34-25.4 62.8-54.5 82v68.1h87.8c51.4-47.2 81.2-117 81.2-195.2z'/>
                  <path fill='#34a853' d='M272.1 544.3c73.9 0 135.9-24.5 181.2-66.7l-87.8-68.1c-24.5 16.5-55.6 26.2-93.4 26.2-71.7 0-132.6-48.4-154.3-113.4H29.6v70.8c45.3 89.3 138.3 151.2 242.5 151.2z'/>
                  <path fill='#fbbc04' d='M117.8 324.3c-10.9-32.5-10.9-67.5 0-100.1v-70.8H29.6c-44 88-44 192.8 0 280.8l88.2-70.8z'/>
                  <path fill='#ea4335' d='M272.1 108.1c39.8-.6 78.1 14.8 107.3 42.5l80.5-80.5C408.1 24.3 344.5-.4 272.1 0 167.9 0 74.9 61.9 29.6 151.2l88.2 70.8c21.8-65 82.7-113.9 154.3-113.9z'/>
                </svg>
              </span>
              Sign in with Google
            </button>

            {/* Sign In Button */}
            <button
              type='submit'
              className='btn gradient-btn auth-button'
              disabled={loading}
            >
              {loading ? '⏳ Signing In...' : <><LogIn size={18} /> Sign In</>}
            </button>

            {/* Forgot Password Link */}
            <div className='auth-link-group'>
              <Link to='#' className='auth-link'>Forgot password?</Link>
            </div>
          </form>

          {/* Sign Up Link */}
          <div className='auth-footer'>
            <p>Don't have an account? <Link to='/signup' className='auth-link-primary'>Sign up here</Link></p>
          </div>
        </motion.div>

        {/* Info Card */}
        <motion.div
          className='auth-info-card'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3>Demo Credentials</h3>
          <p className='info-text'>Test account for demonstration:</p>
          <div className='credential-box'>
            <p><strong>Email:</strong> admin@example.com</p>
            <p><strong>Password:</strong> password123</p>
          </div>
          <p className='info-hint'>💡 Use these credentials to explore the dashboard</p>
        </motion.div>
      </div>
    </main>
  );
}
