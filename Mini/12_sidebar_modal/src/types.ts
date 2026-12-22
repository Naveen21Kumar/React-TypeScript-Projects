export type AppContextState = {
  showSidebar: boolean;
  showModal: boolean;
  setShowSidebar: (showSidebar: boolean) => void;
  setShowModal: (showModal: boolean) => void;
};