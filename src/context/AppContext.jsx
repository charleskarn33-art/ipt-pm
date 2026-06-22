import { createContext, useContext, useState } from 'react';
import { users, towers, workOrders, pmSchedules, technicians, notifications as notifData } from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [towerList, setTowerList] = useState(towers);
  const [workOrderList, setWorkOrderList] = useState(workOrders);
  const [pmList, setPmList] = useState(pmSchedules);
  const [techList] = useState(technicians);
  const [userList] = useState(users);
  const [notifList, setNotifList] = useState(notifData);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const login = (email, password) => {
    const user = users.find(u => u.email === email);
    if (user && password === 'password') {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const logout = () => setCurrentUser(null);

  const markNotifRead = (id) => {
    setNotifList(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    setNotifList(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifList.filter(n => !n.read).length;

  return (
    <AppContext.Provider value={{
      currentUser, login, logout,
      towerList, setTowerList,
      workOrderList, setWorkOrderList,
      pmList, setPmList,
      techList, userList,
      notifList, markNotifRead, markAllRead, unreadCount,
      sidebarOpen, setSidebarOpen,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
