import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import { IoIosArrowDown } from "react-icons/io";
import defaultProfilePicture from "../assets/default.jpg";

export function Navbar({ balanceData, profileImageProp, updatedUsername }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState();
  const [balance, setBalance] = useState();
  const [userTab, setUserTab] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [profileImage, setProfileImage] = useState();
  const [profileImgProp, setProfileImgProp] = useState();

  const navigate = useNavigate();

  const token = Cookies.get("token");
  const tokenHeader = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  useEffect(() => {
    const getUser = async () => {
      try {
        console.log(token);

        if (!token) return;

        const response = await axios.get(
          "http://localhost:3000/user/profile",
          tokenHeader
        );
        if (response.status === 200) {
          console.log("logged data", response);
          setUser(response.data.username);
          setBalance(response.data.balance);
          setIsLoggedIn(true);
          if (!response.data.image) {
            setProfileImage(defaultProfilePicture);
          } else {
            setProfileImage(
              `http://localhost:3000/uploads\\${response.data.image}`
            );
          }
          if (response.data.role === "admin") setIsAdmin(true);
          if (response.data.role === "banned") navigate("/banned");
        }
      } catch (err) {
        console.log(err);
      }
    };
    getUser();
  }, []);

  const handleNavbarNavigation = (route) => {
    navigate(route);
  };

  const handleLogOut = () => {
    Cookies.remove("token");
    window.location.reload();
  };

  return (
    <div className="bg-zinc-900 w-[1100px] mx-auto mt-8 h-16 flex items-center rounded-lg">
      <h2 className="text-indigo-500 text-xl font-bold pl-4 pr-8">CsSkins</h2>
      <div className="flex w-64 text-white text-base items-center font-bolder justify-around">
        <p
          data-route="/"
          className="cursor-pointer hover:text-gray-200"
          onClick={(e) => {
            handleNavbarNavigation(e.target.getAttribute("data-route"));
          }}
        >
          Cases
        </p>
        <p className="cursor-pointer hover:text-gray-200">Market</p>
        <p className="cursor-pointer hover:text-gray-200">Trade</p>
      </div>
      {isLoggedIn ? (
        <div className="flex w-max items-center ml-auto mr-8">
          <div className="bg-zinc-950 border-1 border-indigo-500 rounded-lg mr-4">
            <p className="text-white pr-2 pl-2 text-center text-lg">
              {balanceData <= balance ? balanceData : balance} €
            </p>
          </div>

          <div className="w-8 h-8  mr-2">
            <img
              className="w-8 h-8 rounded-full border-2 border-zinc-300"
              src={profileImageProp ? profileImageProp : profileImage}
              alt=""
            />
          </div>
          <p className="text-white text-lg">
            {updatedUsername ? updatedUsername : user}
          </p>
          <button
            onClick={() => setUserTab(!userTab)}
            className="cursor-pointer hover:text-zinc-200 text-white text-xl"
          >
            <IoIosArrowDown />
          </button>
          {userTab && (
            <div className="w-42 absolute mt-48 ml-12 border-1 rounded-md border-zinc-700 h-min bg-zinc-900">
              <div className="w-full h-8 flex mt-1 justify-center items-center text-white text-lg">
                <p
                  data-route="/profile"
                  className="cursor-pointer hover:text-gray-200"
                  onClick={(e) => {
                    handleNavbarNavigation(e.target.getAttribute("data-route"));
                  }}
                >
                  Profile
                </p>
              </div>
              <div className="w-full h-8 flex mt-1 justify-center items-center text-white text-lg">
                <p
                  data-route="/inventory"
                  className="cursor-pointer hover:text-gray-200"
                  onClick={(e) => {
                    handleNavbarNavigation(e.target.getAttribute("data-route"));
                  }}
                >
                  Inventory
                </p>
              </div>

              {isAdmin && (
                <div className="w-full h-8 mt-1 flex justify-center items-center text-white text-lg">
                  <p
                    data-route="/admin"
                    className="cursor-pointer hover:text-gray-200"
                    onClick={(e) => {
                      handleNavbarNavigation(
                        e.target.getAttribute("data-route")
                      );
                    }}
                  >
                    Admin Panel
                  </p>
                </div>
              )}

              <button
                onClick={handleLogOut}
                className="bg-indigo-500 w-full mt-1 h-8 rounded-br-md rounded-bl-md text-white text-lg hover:bg-indigo-600 cursor-pointer"
              >
                Log out
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="flex w-32 items-center ml-auto">
          <button
            data-route="/signin"
            onClick={(e) => {
              handleNavbarNavigation(e.target.getAttribute("data-route"));
            }}
            className="bg-indigo-500 w-24 h-8 rounded-sm font-bold text-white cursor-pointer hover:bg-indigo-600"
          >
            Login
          </button>
        </div>
      )}
    </div>
  );
}
