import { FaTimes } from "react-icons/fa";
import { useGlobalContext } from "./context";

const Modal = () => {
  const { showModal, setShowModal } = useGlobalContext();
  return (
    <div className={showModal ? "modal-overlay show-modal" : "modal-overlay"}>
      <div className="modal-container">
        <h3>Modal Content</h3>
        <button
          className="modal-close-btn"
          onClick={() => setShowModal(false)}
          aria-label="close modal"
        >
          <FaTimes />
        </button>
      </div>
    </div>
  );
};

export default Modal;
