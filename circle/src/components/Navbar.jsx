import React, { useContext } from "react";
import {
  Navbar as HeroNavbar,
  NavbarBrand,
  NavbarContent,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
} from "@heroui/react";
import { AuthContext } from "../context/authcontext";
import {  Link } from "react-router-dom";

export default function Navbar() {

const { user, setUserToken } = useContext(AuthContext);

  function logout() {
    localStorage.removeItem("token");
    setUserToken(null);
   
  }

  return (
    <HeroNavbar>
      <NavbarBrand>
        <Link to="/" className="font-bold text-inherit">
          social app
        </Link>
      </NavbarBrand>
      <div className="flex gap-10 border-1 border-gray-400  rounded-xl p-[10px]">
        <div>
          <Link to="/" className="font-bold text-inherit border border-1 border-gray-400  rounded-xl p-[5px] hover:bg-gray-200">
            feed
          </Link>
        </div>
        <div>
          <Link to="/profile" className="font-bold text-inherit border border-1 border-gray-400 rounded-xl p-[5px] hover:bg-gray-200">
            profile
          </Link>
        </div>
         <div>
          <Link to="/settings" className="font-bold text-inherit border border-1 border-gray-400 rounded-xl p-[5px] hover:bg-gray-200">
            settings
          </Link>
        </div>
         
      </div>

      <NavbarContent as="div" justify="end">
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              isBordered
              as="button"
              className="transition-transform"
              color="secondary"
              name="User"
              size="sm"
              src={user?.photo || "https://i.pravatar.cc/150"}
            />
          </DropdownTrigger>

          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownItem key="profile">
              <Link to="/profile" className="w-full block">
                Profile
              </Link>
            </DropdownItem>

            <DropdownItem key="logout" color="danger" onClick={logout}>
              Log Out
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>
    </HeroNavbar>
  );
}
