import { createContext, useContext, useState, type ReactNode } from "react";
import type { AppContextState } from "./types";

const AppContext = createContext<AppContextState | undefined>(undefined);

export const useGlobalContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useGlobalContext must be used within AppProvider");
  }
  return context;
};

type AppProviderProps = {
  children: ReactNode;
};

const AppProvider = ({ children }: AppProviderProps) => {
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
