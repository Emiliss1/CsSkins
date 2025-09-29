import React, { useEffect, useState } from "react";
import { Navbar } from "./navbar";
import Cookies from "js-cookie";
import axios from "axios";
import { AuthErr } from "./auth/authErr";
import { data } from "react-router-dom";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import { BanErr } from "./auth/banErr";
import { PermErr } from "./auth/permErr";

function Inventory() {
  const [skinsData, setSkinsData] = useState([]);
  const [skins, setSkins] = useState([]);
  const [authErr, setAuthErr] = useState();
  const [rarityDropdown, setRarityDropdown] = useState(false);
  const [searchSkins, setSearchSkins] = useState([]);
  const [filterSkins, setFilterSkins] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [lastPage, setLastPage] = useState();
  const [btnForward, setBtnForward] = useState("flex");
  const [btnBack, setBtnBack] = useState("flex");

  const rarities = [
    {
      name: "All",
      color: "white",
    },
    {
      name: "Mil-Spec Grade",
      color: "#4b69ff",
    },
    {
      name: "Restricted",
      color: "#8847ff",
    },
    {
      name: "Classified",
      color: "#d32ce6",
    },
    {
      name: "Covert",
      color: "#eb4b4b",
    },
  ];

  useEffect(() => {
    const getSkins = async () => {
      const token = Cookies.get("token");
      const tokenHeader = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      try {
        const response = await axios.get(
          "http://localhost:3000/skins",
          tokenHeader
        );

        if (response.status === 200) {
          // setSkins(response.data);
          setSkinsData(response.data);
          pagination(response.data);
        }
        console.log("response", response);
      } catch (err) {
        console.log(err);
        setAuthErr(<AuthErr />);
        if (err.status === 403) {
          setAuthErr(<PermErr />);
        }
      }
    };
    getSkins();
  }, []);

  useEffect(() => {
    let data = skinsData;

    if (searchSkins.length > 0) data = searchSkins;
    if (filterSkins.length > 0) data = filterSkins;

    pagination(data, currentPage);
  }, [currentPage]);

  const pagination = (data, curPage = 0) => {
    const itemsPerPage = 16;
    const totalPages = Math.ceil(data.length / itemsPerPage);
    setLastPage(totalPages);
    const pageItems = [];
    for (
      let i = curPage * itemsPerPage;
      i < itemsPerPage * (curPage + 1);
      i++
    ) {
      if (data[i]) {
        pageItems.push(data?.[i]);
      }
    }

    console.log("pages", pageItems);
    console.log(totalPages);
    setSkins(pageItems);

    if (curPage + 1 >= totalPages) setBtnForward("hidden");
    else setBtnForward("flex");

    if (curPage <= 0) setBtnBack("hidden");
    else setBtnBack("flex");
  };

  const handleSkinSearch = (value) => {
    const data = filterSkins.length === 0 ? skinsData : filterSkins;

    const filteredSkins = data.filter((skin) =>
      skin.name.toLowerCase().includes(value)
    );
    setSkins(filteredSkins);
    setSearchSkins(filteredSkins);
    pagination(filteredSkins);
    setCurrentPage(0);

    if (value.trim() === "") {
      setSkins(data);
      pagination(data);
      setCurrentPage(0);
    }
    console.log(filteredSkins);
  };

  const handleRarityFilter = (rarity) => {
    const data = searchSkins.length === 0 ? skinsData : searchSkins;
    console.log("dataa", data);
    const filteredSkins = data.filter((skin) => skin.rarity === rarity);
    setSkins(filteredSkins);
    setFilterSkins(filteredSkins);
    pagination(filteredSkins);
    setCurrentPage(0);

    if (rarity === "All") {
      setSkins(data);
      pagination(data);
      setCurrentPage(0);
    }
    console.log(filteredSkins);
  };

  return (
    <div>
      <Navbar />
      {authErr || (
        <div className="w-[1100px] h-max  pb-10 mb-10  mt-8 bg-zinc-900 mx-auto rounded-lg">
          <div className="w-[1100px] flex items-center h-20 rounded-tr-lg rounded-tl-lg bg-zinc-950">
            <button
              onClick={() => setRarityDropdown(!rarityDropdown)}
              className="w-48 cursor-pointer pl-2 pr-2 hover:bg-zinc-800  bg-zinc-900 h-8 rounded-md text-white text-lg ml-8"
            >
              Rarity <span className="ml-18">⮟</span>
            </button>
            {rarityDropdown && (
              <div className="w-48 rounded-sm h-52 bg-zinc-800 absolute mt-66 ml-4">
                {rarities &&
                  rarities.map((item, index) => (
                    <div
                      key={index}
                      onClick={() => handleRarityFilter(item.name)}
                      className="w-full cursor-pointer text-white text-lg text-center  h-10  rounded-sm hover:bg-zinc-900"
                    >
                      <p className="pt-1">{item.name}</p>
                      <div
                        className="w-full  mt-1 rounded-sm h-1"
                        style={{ backgroundColor: item.color }}
                      ></div>
                    </div>
                  ))}
              </div>
            )}

            <div className="flex w-full items-center justify-end">
              <input
                placeholder="Search"
                className="bg-zinc-900 text-white pl-4 pr-4 rounded-md h-8 mr-8"
                type="text"
                onChange={(e) => {
                  handleSkinSearch(e.target.value);
                }}
              />
            </div>
          </div>
          <div className="ml-24 flex flex-wrap gap-4 mt-8">
            {skins.length === 0 ? (
              <p className="text-center mx-auto pr-24 text-white text-xl">
                Skins not found
              </p>
            ) : (
              skins.map((skin, index) => (
                <div
                  key={index}
                  className="w-52  h-52 bg-zinc-700/20 rounded-sm"
                >
                  <img className="w-44 mx-auto" src={skin.image} alt="" />
                  <p className="text-white  text-center mt-2">{skin.name}</p>
                  <div
                    className="w-full h-2 rounded-bl-sm rounded-br-sm mt-8"
                    style={{ backgroundColor: skin.color }}
                  ></div>
                </div>
              ))
            )}
          </div>
          <div className="flex mt-8 justify-center gap-2">
            <button
              onClick={() => {
                setCurrentPage((prev) => prev - 1);
              }}
              className={`w-10 cursor-pointer hover:bg-zinc-800 rounded-sm text-white text-2xl ${btnBack} justify-center items-center h-10 bg-zinc-950`}
            >
              <IoIosArrowBack />
            </button>
            <div className="w-20 h-10 rounded-sm bg-zinc-950 text-white text-lg flex items-center justify-center">
              <p>
                {currentPage + 1}/{lastPage}
              </p>
            </div>
            <button
              onClick={() => {
                setCurrentPage((prev) => prev + 1);
              }}
              className={`w-10 cursor-pointer hover:bg-zinc-800 rounded-sm text-white text-2xl ${btnForward} justify-center items-center h-10 bg-zinc-950`}
            >
              <IoIosArrowForward />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Inventory;
