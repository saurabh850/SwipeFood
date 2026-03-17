import React from 'react';
import { Link } from 'react-router-dom';
import './auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserLogin = () => {
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        const response = await axios.post('http://localhost:3000/api/auth/user/login', {
            email,
            password
        }, {
            withCredentials: true
        })

        console.log(response.data);
        navigate('/');
    }
    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h1 className="auth-title">Welcome Back</h1>
                    <p className="auth-subtitle">Log in to your User account</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label" htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className="auth-input"
                            placeholder="user@example.com"
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label" htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            className="auth-input"
                            placeholder="••••••••"
                        />
                    </div>

                    <button type="submit" className="auth-button">Log In</button>
                </form>

                <div className="auth-footer">
                    <div>
                        Don't have an account?
                        <Link to="/user/register" className="auth-link">Sign up</Link>
                    </div>
                    <div style={{ marginTop: '0.75rem' }}>
                        Are you a partner?
                        <Link to="/food-partner/login" className="auth-link">Log in as a Food Partner</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserLogin;
