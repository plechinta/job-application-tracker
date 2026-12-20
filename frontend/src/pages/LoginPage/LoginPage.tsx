import { Link, useNavigate } from 'react-router-dom';
import { useState, type FormEvent } from 'react';
import { loginUser } from '../../api/auth';
import axios from 'axios';
import './LoginPage.css';
import openedEyeIcon from '../../assets/icons/closed_eye.png';
import closedEyeIcon from '../../assets/icons/opened_eye.png';



export default function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const data = await loginUser(email, password); 
            localStorage.setItem('token', data.token);
            localStorage.setItem('userName', data.name);
            navigate('/');
        } catch (err) {
            if (axios.isAxiosError(err)) {
                setError(err.response?.data?.message || 'Login Error');
            } else {
                setError('Something went wrong')
            }
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h2>Вход в Job Tracker</h2>
                {error && <div className="error-message">{error}</div>}
                <div className="form-group">
                    <label
                        htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Пароль</label>
                    <div className="password-wrapper">
                        <input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                        >
                            <img
                                src={showPassword ? closedEyeIcon : openedEyeIcon}
                                alt={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
                                width="20"
                                height="20"
                            />
                        </button>
                    </div>
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? 'Login in...' : 'Log in'}
                </button>

                <p className="auth-switch">
                    Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
                </p>
            </form>
        </div>
    );
}