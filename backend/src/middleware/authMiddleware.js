import jwt from 'jsonwebtoken'; // Импортируем ДЖВТ я так понял это просто библиотеку для работы импортируем 
import User from '../models/User.js'; // Импортируем модель юзера 

export const protect = async (req, res, next) => { // Создаем асинхронную функцию с трема параметрами req - запрос сервера res - ответ next - дает запуск следующим функциям программы после проверки 
    let token; // создаем переменную токен для того чтобы в трай с ней работать 
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) { // проверка хз как она работает и я не понимаю тут слова кажется они с jwt библиотеки 
        try {
            token = req.headers.authorization.split(' ')[1]; // хз 

            const decoded = jwt.verify(token, process.env.JWT_SECRET); // я так понимаю тут происходит процесс сравнивания токена 

            req.user = await User.findById(decoded.id).select('-password'); // тут я мало понимаю но мы берем пароль юзара по айди и берем его пароль хотя не совсем ясно 

            next() // даем добро на то что бы можно было программе работать дальше 
        } catch (error) { 
            return res.status(401).json({ message: 'Not authrized, token failed' }); // если возникнет ошибка в блоке трай 
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' }) // я хз как это может случиться но тут тоже проверка на токен если он не авторизирован 
    }
}