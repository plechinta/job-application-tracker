import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';


export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body || {};

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Некорректный запрос' })
        }

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'Пользователь с таким email уже существует' })
        }

        const salt = await bcryptjs.genSalt(10)
        const hashedPassword = await bcryptjs.hash(password, salt)

        const user = await User.create({
            name: name,
            email: email,
            password: hashedPassword,
        })

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '30d' }
        )

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: token,
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body || {};
        if (!email || !password) {
            return res.status(400).json({ message: 'Введите email или password' })
        }

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(401).json({ message: 'Такого пользователя не существует' })
        }

        const comparedPass = await bcryptjs.compare(password, user.password)
        if (!comparedPass) {
            return res.status(401).json({ message: 'Неавторизирован' })
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '30d' }
        )

        console.log('Вход успешен!');
        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: token,так 
        });
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

