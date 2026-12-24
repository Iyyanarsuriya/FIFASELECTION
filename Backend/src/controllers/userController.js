import jwt from 'jsonwebtoken';
import User from '../models/User.js';

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET || 'world_sports_connect_talentflow_secret',
    { expiresIn: '7d' }
  );
}

export async function createUser(req, res) {
  try {
    const {
      fullName,
      email,
      password,
      role,
      clubOrOrganization,
      country,
      surnameFirstNameDobKey,
      surname,
      firstName,
      dateOfBirth,
      countryOfBirth,
      sex,
      height,
    } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({
        message: 'fullName, email, and password are required.',
      });
    }

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ message: 'A user with this email already exists.' });
    }

    const user = await User.create({
      fullName,
      email,
      password,
      role,
      clubOrOrganization,
      country,
      surnameFirstNameDobKey,
      surname,
      firstName,
      dateOfBirth,
      countryOfBirth,
      sex,
      height,
    });

    return res.status(201).json({
      user,
      token: signToken(user),
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to create user.' });
  }
}

export async function loginUser(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ where: { email } });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    return res.status(200).json({
      user,
      token: signToken(user),
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Login failed.' });
  }
}

export async function getUsers(_req, res) {
  try {
    const users = await User.findAll({
      order: [['createdAt', 'DESC']],
    });
    return res.status(200).json({ users });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch users.' });
  }
}

export async function getUserById(req, res) {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch user.' });
  }
}
