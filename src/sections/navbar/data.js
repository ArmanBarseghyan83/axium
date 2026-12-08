import {
  LuHouse,
  LuInfo,
  LuWrench,
  LuFolderOpen,
  LuMail
} from "react-icons/lu";

const data = [
  { id: 1, link: "#", title: "HOME" },
  { id: 2, link: "#about", title: "ABOUT" },
  { id: 3, link: "#services", title: "SERVICES" },
  { id: 4, link: "#projects", title: "PROJECTS" },
  { id: 5, link: "#contact", title: "CONTACT" },
];

const icondata = [
  { id: 1, link: "#", title: <LuHouse /> },
  { id: 2, link: "#about", title: <LuInfo /> },
  { id: 3, link: "#services", title: <LuWrench /> },
  { id: 4, link: "#projects", title: <LuFolderOpen /> },
  { id: 5, link: "#contact", title: <LuMail /> },
];

export default data;
export { icondata };
