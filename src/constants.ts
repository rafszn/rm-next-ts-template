import { RiUserLine } from "react-icons/ri";
import { HiMiniHome } from "react-icons/hi2";
import { IoFileTrayFull } from "react-icons/io5";
import { BiCategory, BiMessageSquare } from "react-icons/bi";

const NAV_ITEMS = [
  { label: "Home", href: "/", icon: HiMiniHome },
  { label: "Categories", href: "/categories", icon: BiCategory },
  { label: "Orders", href: "/orders", icon: IoFileTrayFull },
  { label: "Messages", href: "/messages", icon: BiMessageSquare },
  { label: "Account", href: "/account", icon: RiUserLine },
];

export { NAV_ITEMS };
