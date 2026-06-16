import { UserRepository } from '../repository/UserRepository.js';

export const UserService = {
  register({ name, email, password }) {
    if (UserRepository.findByEmail(email)) throw new Error('E-mail já cadastrado.');
    if (!name || !email || !password) throw new Error('Preencha todos os campos.');
    const user = UserRepository.save({ id: UserRepository.nextId(), name, email, password });
    UserRepository.setCurrent(user);
    return user;
  },

  login({ email, password }) {
    const user = UserRepository.findByEmail(email);
    if (!user || user.password !== password) throw new Error('E-mail ou senha incorretos.');
    UserRepository.setCurrent(user);
    return user;
  },

  logout() { UserRepository.setCurrent(null); },
  getCurrent() { return UserRepository.getCurrent(); },
  isLoggedIn() { return !!UserRepository.getCurrent(); },
};
