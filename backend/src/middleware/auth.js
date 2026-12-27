import jwt from 'jsonwebtoken';
import { loadStore } from '../store.js';

export function getJwtSecret() {
  return process.env.JWT_SECRET || 'techbox-dev-secret-change-in-production';
}

export function signToken(user) {
  return jwt.sign({ userId: user.id, email: user.email }, getJwtSecret(), {
    expiresIn: '7d'
  });
}

export function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : null;

  if (!token) {
    return res.status(401).json({ message: 'Authentication required. Please sign in.' });
  }

  try {
    const payload = jwt.verify(token, getJwtSecret());
    const store = loadStore();
    const user = store.users.find((u) => u.id === payload.userId);
    if (!user) {
      return res.status(401).json({ message: 'Session expired. Please sign in again.' });
    }
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired token. Please sign in again.' });
  }
}
