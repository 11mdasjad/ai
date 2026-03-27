import { useState } from 'react';

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const submit = async (ev) => {
    ev.preventDefault();
    const res = await fetch('http://localhost:4000/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();

    if (res.ok) {
      localStorage.setItem('reportAuthToken', data.token);
      localStorage.setItem('reportUser', JSON.stringify(data.user));
      setMessage('Account created. Redirecting...');
      setTimeout(() => (window.location.href = '/dashboard'), 300);
    } else {
      setMessage(data.error || 'Signup failed');
    }
  };

  return (
    <main className='page container'>
      <section className='auth-box'>
        <h2>Sign Up</h2>
        <form onSubmit={submit}>
          <label>Email</label>
          <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} required />
          <label>Password</label>
          <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button className='btn' type='submit'>Sign Up</button>
          {message && <p className='hint'>{message}</p>}
        </form>
      </section>
    </main>
  );
}
