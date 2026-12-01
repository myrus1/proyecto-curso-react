import { createContext, useContext, useMemo, useState } from 'react';

const UserContext = createContext();

const STORAGE_KEY = 'techlab-user-id';

const readUserId = () => {
  const stored = Number(localStorage.getItem(STORAGE_KEY));
  return Number.isInteger(stored) && stored > 0 ? stored : 1;
};

export const UserProvider = ({ children }) => {
  const [userId, setUserIdState] = useState(readUserId);

  const setUserId = (value) => {
    const parsed = Number(value);
    if (!Number.isInteger(parsed) || parsed <= 0) {
      return false;
    }
    setUserIdState(parsed);
    localStorage.setItem(STORAGE_KEY, String(parsed));
    return true;
  };

  const logout = () => {
    setUserIdState(1);
    localStorage.setItem(STORAGE_KEY, '1');
    localStorage.removeItem('techlab-cart');
  };

  const value = useMemo(
    () => ({ userId, setUserId, logout }),
    [userId]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => useContext(UserContext);
