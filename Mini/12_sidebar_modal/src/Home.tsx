import { FaBars } from "react-icons/fa6";
import { useGlobalContext } from "./context";
const Home = () => {
  const { setShowModal, setShowSidebar } = useGlobalContext();
  return (
    <main>
      <button
        className="sidebar-toggle"
        onClick={() => setShowSidebar(true)}
        aria-label="Open sidebar"
      >
        <FaBars />
      </button>
      <button className="btn" onClick={() => setShowModal(true)}>
        show modal
      </button>
    </main>
  );
};

export default Home;
