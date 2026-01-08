import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/user.js';

// Register a new user
export const register = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
        return res.status(400).json({ message: 'All fields are required' });

    const existingUser = await User.findOne({ email });
    if (existingUser)
        return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name,
        email,
        password: hashedPassword
    });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({ message: 'User created successfully', user, token });
};


// Login a user
export const login = async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password)
        return res.status(400).json({ message: 'All fields are required' });

    const user = await User.findOne({ email });
    if (!user)
        return res.status(400).json({ message: 'User not found' });

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect)
        return res.status(400).json({ message: 'Invalid password' });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.status(200).json({ message: 'Login successful', user, token });
};


// Logout a user
export const logout = async (req, res) => {
    res.status(200).json({ message: 'Logout successful' });
};


// Get current user (me)
export const me = async (req, res) => {
    const user = await User.findById(req.userId).select('-password');
    if (!user)
        return res.status(400).json({ message: 'User not found' });
    res.status(200).json({ user });
};

// Get a user by id
export const getUser = async (req, res) => {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user)
        return res.status(400).json({ message: 'User not found' });
    res.status(200).json({ user });
};


