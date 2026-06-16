import Database from '../database/Database.js';
import { User } from '../models/User.js';

export const UserRepository = {
  findAll() {
    return Database.getCollection('users').map(u => new User(u));
  },
  findByEmail(email) {
    const u = Database.getCollection('users').find(u => u.email === email);
    return u ? new User(u) : null;
  },
  save(user) {
    const users = Database.getCollection('users');
    users.push({ ...user });
    Database.setCollection('users', users);
    return new User(user);
  },
  nextId() {
    const users = Database.getCollection('users');
    return users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
  },
  getCurrent() {
    return Database.getCollection('currentUser');
  },
  setCurrent(user) {
    Database.setCollection('currentUser', user ? { ...user } : null);
  },
};
