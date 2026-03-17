import React from 'react';
import { Link } from 'react-router-dom';
import './auth.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FoodPartnerRegister = () => {
    const navigate = useNavigate();
    const handleSubmit = async (e) => {
        e.preventDefault();
        const fullName = e.target.fullName.value;
        const email = e.target.email.value;
        const storeUrl = e.target.storeUrl.value;
        const password = e.target.password.value;

        const response = await axios.post('http://localhost:3000/api/auth/food-partner/register', {
            fullName,
            email,
            storeUrl,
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
                    <h1 className="auth-title">Partner with Us</h1>
                    <p className="auth-subtitle">Create a Food Partner account</p>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label" htmlFor="fullName">Restaurant/Partner Name</label>
                        <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            className="auth-input"
                            placeholder="Tasty Bites"
                        />
                    </div>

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
                        <label className="input-label" htmlFor="storeUrl">Store Website URL</label>
                        <input
                            type="url"
                            id="storeUrl"
                            name="storeUrl"
                            className="auth-input"
                            placeholder="https://yourstore.com"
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

                    <button type="submit" className="auth-button">Register Business</button>
                </form>

                <div className="auth-footer">
                    <div>
                        Already a partner?
                        <Link to="/food-partner/login" className="auth-link">Log in</Link>
                    </div>
                    <div style={{ marginTop: '0.75rem' }}>
                        Not a partner?
                        <Link to="/user/register" className="auth-link">Register as a normal User</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FoodPartnerRegister;
