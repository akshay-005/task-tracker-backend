const prisma = require('../config/prisma');

// GET /users/me  — logged in user's own profile
const getMe = async (req, res) => {
  res.json({ user: req.user });
};

// GET /users  — admin only: get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    });
    res.json({ users });
  } catch (error) {
    res.status(500).json({ message: 'Server error.' });
  }
};

// DELETE /users/:id  — admin only: delete a user
const deleteUser = async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    await prisma.user.delete({ where: { id: userId } });
    res.json({ message: 'User deleted successfully.' });
  } catch (error) {
    res.status(404).json({ message: 'User not found.' });
  }
};

module.exports = { getMe, getAllUsers, deleteUser };