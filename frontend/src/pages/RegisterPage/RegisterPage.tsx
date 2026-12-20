import { Link, useNavigate } from 'react-router-dom';
import '../LoginPage/LoginPage.css';
import { useState, type FormEvent } from 'react';
import { registerUser } from '../../api/auth'
import axios from 'axios';
import openedEyeIcon from '../../assets/icons/closed_eye.png';
import closedEyeIcon from '../../assets/icons/opened_eye.png';


export default function RegisterPage() {
    const navigate = useNavigate();
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false);
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const data = await registerUser(name, email, password);
            localStorage.setItem('token', data.token)
            localStorage.setItem('userName', data.name)
            navigate('/dashboard')
        } catch (err) {
            if (axios.isAxiosError(err)) {
                setError(err.response?.data?.message || 'Registration Error');
            } else {
                setError('Something went wrong')
            }
        } finally {
            setLoading(false);
        }
    }


    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h2>Регистрация в Job Tracker</h2>
                {error && <div className="error-message">{error}</div>}
                <div className="form-group">
                    <label htmlFor="name">Имя</label>
                    <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email</label>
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
                    {loading ? 'Регистрация...' : 'Зарегистрироваться'}
                </button>

                <p className="auth-switch">
                    Уже есть аккаунт? <Link to="/login">Войти</Link>
                </p>
            </form>
        </div>
    );
}