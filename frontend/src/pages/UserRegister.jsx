import React from 'react';
import { Link } from 'react-router-dom';
import './auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserRegister = () => {
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        const fullName = e.target.fullName.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        const response = await axios.post('http://localhost:3000/api/auth/user/register', {
            fullName,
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
                    <h1 className="auth-title">Create an Account</h1>
                    <p className="auth-subtitle">Join us as a User today</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label" htmlFor="fullName">Full Name</label>
                        <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            className="auth-input"
                            placeholder="John Doe"
                        />
                    </div>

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

                    <button type="submit" className="auth-button">Sign Up</button>
                </form>

                <div className="auth-footer">
                    <div>
                        Already have an account?
                        <Link to="/user/login" className="auth-link">Log in</Link>
                    </div>
                    <div style={{ marginTop: '0.75rem' }}>
                        Want to partner with us?
                        <Link to="/food-partner/register" className="auth-link">Register as a Food Partner</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserRegister;
