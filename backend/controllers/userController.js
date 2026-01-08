import User from '../models/user.js';

export const getUser = async (req, res) => {
    try {
        const users = await User.find({
            _id: { $ne: req.userId }, // exclude logged-in user
          }).select("-password");

        res.status(200).json({ users });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch users', error: error.message });
    }
};


export const searchUsers = async (req, res) => {
    try {
        const { query } = req.query;

        if (!query) {
            return res.status(400).json({ message: 'Query is required' });
        }

        const users = await User.find({
            _id: { $ne: req.userId },
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { email: { $regex: query, $options: 'i' } }
            ]
        })
        .select('-password');

        res.status(200).json({ users });
    } catch (error) {
        res.status(500).json({ message: 'Failed to search users', error: error.message });
    }
};
export const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json({ user });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch user', error: error.message });
    }
};

