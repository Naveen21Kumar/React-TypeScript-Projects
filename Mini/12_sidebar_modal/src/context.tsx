import { createContext, useContext, useState } from "react";

const AppContext = createContext(false);

export const useGlobalContext = () => useContext(AppContext);

const AppProvider = ({ children }) => {
  const [showSidebar, setShowSidebar] = useState(false);
  const [showModal, setShowModal] = useState(false);

  return (
    <AppContext.Provider
      value={{ showModal, setShowModal, showSidebar, setShowSidebar }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;
