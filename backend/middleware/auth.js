import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const verifyToken = async (req, res, next) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Access Denied' });

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    
    // Check if the user STILL exists in the DB (prevents stale tokens from wiped DBs)
    const userExists = await User.findById(verified.id);
    if (!userExists) return res.status(401).json({ message: 'Stale token. Please re-login.' });

    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ message: 'Invalid Token' });
  }
};