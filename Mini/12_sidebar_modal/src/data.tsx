import {
  FaBehance,
  FaFacebook,
  FaLinkedin,
  FaTwitter,
  FaSketch,
  FaHome,
  FaUserFriends,
  FaFolderOpen,
  FaCalendarAlt,
  FaWpforms,
} from "react-icons/fa";
export const links = [
  {
    id: 1,
    url: "/",
    text: "home",
    icon: <FaHome />,
  },
  {
    id: 2,
    url: "/team",
    text: "team",
    icon: <FaUserFriends />,
  },
  {
    id: 3,
    url: "/projects",
    text: "projects",
    icon: <FaFolderOpen />,
  },
  {
    id: 4,
    url: "/calendar",
    text: "calendar",
    icon: <FaCalendarAlt />,
  },
  {
    id: 5,
    url: "/documents",
    text: "documents",
    icon: <FaWpforms />,
  },
];

export const social = [
  {
    id: 1,
    label: "Facebook",
    url: "https://www.facebook.com",
    icon: <FaFacebook />,
  },
  {
    id: 2,
    label: "Twitter",
    url: "https://www.twitter.com",
    icon: <FaTwitter />,
  },
  {
    id: 3,
    label: "LinkedIn",
    url: "https://www.linkedin.com",
    icon: <FaLinkedin />,
  },
  {
    id: 4,
    label: "Behance",
    url: "https://www.behance.net",
    icon: <FaBehance />,
  },
  {
    id: 5,
    label: "Sketch",
    url: "https://www.sketch.com",
    icon: <FaSketch />,
  },
];
