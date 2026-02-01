
import { User, Reassignment, Settings } from '../types';

const USERS_KEY = 'globalservice_users';
const REASSIGNMENTS_KEY = 'globalservice_reassignments';
const SETTINGS_KEY = 'globalservice_settings';

const INITIAL_USERS: User[] = [
  { id: '1', name: 'Lucio', password: '1234', createdAt: new Date().toISOString() }
];

const INITIAL_SETTINGS: Settings = {
  whatsappNumber: '+5592992926772'
};

export const db = {
  getUsers: (): User[] => {
    const data = localStorage.getItem(USERS_KEY);
    if (!data) {
      localStorage.setItem(USERS_KEY, JSON.stringify(INITIAL_USERS));
      return INITIAL_USERS;
    }
    return JSON.parse(data);
  },

  addUser: (user: Omit<User, 'id' | 'createdAt'>) => {
    const users = db.getUsers();
    const newUser: User = {
      ...user,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    return newUser;
  },

  deleteUser: (id: string) => {
    const users = db.getUsers();
    const userToDelete = users.find(u => u.id === id);
    if (userToDelete?.name === 'Lucio') return false;
    
    localStorage.setItem(USERS_KEY, JSON.stringify(users.filter(u => u.id !== id)));
    return true;
  },

  getReassignments: (): Reassignment[] => {
    const data = localStorage.getItem(REASSIGNMENTS_KEY);
    return data ? JSON.parse(data) : [];
  },

  addReassignment: (data: Omit<Reassignment, 'id' | 'createdAt'>) => {
    const items = db.getReassignments();
    const newItem: Reassignment = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(REASSIGNMENTS_KEY, JSON.stringify([newItem, ...items]));
    return newItem;
  },

  getSettings: (): Settings => {
    const data = localStorage.getItem(SETTINGS_KEY);
    if (!data) {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(INITIAL_SETTINGS));
      return INITIAL_SETTINGS;
    }
    return JSON.parse(data);
  },

  updateSettings: (newSettings: Partial<Settings>) => {
    const current = db.getSettings();
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...current, ...newSettings }));
  }
};
