import React, { useState } from 'react';
import axios from 'axios';
import { BuildingIcon } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Login({ onLogin }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isRegistering ? 'register' : 'login';
    try {
      const res = await axios.post(`/api/${endpoint}`, { username, password });
      if (res.data.success) {
        toast.success(isRegistering ? 'Registration successful!' : 'Login successful!');
        onLogin(res.data.user);
      }
    } catch (err) {
      if (err.response && err.response.data) {
         toast.error(err.response.data.message || err.response.data.error || (isRegistering ? 'Registration failed' : 'Invalid username or password'));
      } else {
         toast.error(err.message || (isRegistering ? 'Registration failed' : 'Invalid username or password'));
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div style={{display: 'flex', justifyContent: 'center', marginBottom: '1rem'}}>
          <div style={{background: 'rgba(79, 70, 229, 0.2)', padding:'1rem', borderRadius:'50%'}}>
            <BuildingIcon size={40} color="#818cf8"/>
          </div>
        </div>
        <h1 className="login-title">{isRegistering ? "Create Account" : "Welcome Back"}</h1>
        <p className="login-subtitle">{isRegistering ? "Register for Gasabo Real Estate" : "Sign in to Gasabo Real Estate"}</p>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Username" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            required
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required
          />
          <button type="submit" className="full-width">{isRegistering ? "Register" : "Sign In"}</button>
        </form>
        
        <p style={{textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)'}}>
          {isRegistering ? "Already have an account? " : "Don't have an account? "}
          <button 
            type="button" 
            onClick={() => { setIsRegistering(!isRegistering); setUsername(''); setPassword(''); }} 
            style={{background: 'transparent', padding: 0, color: 'var(--primary)', cursor: 'pointer', display: 'inline', width: 'auto'}}
          >
            {isRegistering ? "Log in" : "Create one"}
          </button>
        </p>
      </div>
    </div>
  );
}
