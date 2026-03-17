import React from 'react';
import { Link } from 'react-router-dom';
import './auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FoodPartnerLogin = () => {
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        const response = await axios.post('http://localhost:3000/api/auth/food-partner/login', {
            email,
            password
        }, {
            withCredentials: true
        })

        console.log(response.data);
        navigate('/create-food');
    }
    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h1 className="auth-title">Partner Login</h1>
                    <p className="auth-subtitle">Manage your Food Partner account</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label" htmlFor="email">Business Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            className="auth-input"
                            placeholder="partner@example.com"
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

                    <button type="submit" className="auth-button">Access Dashboard</button>
                </form>

                <div className="auth-footer">
                    <div>
                        Want to become a partner?
                        <Link to="/food-partner/register" className="auth-link">Sign up</Link>
                    </div>
                    <div style={{ marginTop: '0.75rem' }}>
                        Not a partner?
                        <Link to="/user/login" className="auth-link">Log in as a normal User</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FoodPartnerLogin;
