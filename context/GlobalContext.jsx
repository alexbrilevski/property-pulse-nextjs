'use client';
import { createContext, useContext, useState } from 'react';

const GlobalContext = createContext();

export const GlobalContextProvider = ({ children }) => {
  const [unreadMessageCount, setUnreadMessageCount] = useState(0);

  const context = {
    unreadMessageCount,
    setUnreadMessageCount,
  };

  return <GlobalContext.Provider value={context}>{children}</GlobalContext.Provider>;
};

export const useGlobalContext = () => {
  return useContext(GlobalContext);
};
