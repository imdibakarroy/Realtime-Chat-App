import React, { useState } from "react";
import { MdOutlineSearch } from "react-icons/md";
import OtherUsers from "./OtherUsers";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { setAuthUser } from "../redux/userSlice";

function Sidebar() {
  const [search, setSearch] = useState("");
  const { otherUsers } = useSelector((store) => store.user);
  const dispatch = useDispatch()
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8080/api/v1/user/logout"
      );
      navigate("/login");
      toast.success(res.data.message);
      dispatch(setAuthUser(null));
    } catch (error) {
      console.log(error);
    }
  };

  const filteredUsers =
    !search.trim()
      ? otherUsers || []
      : otherUsers?.filter((user) =>
        user.fullName?.toLowerCase().includes(search.toLowerCase())
      ) || [];

  return (
    <div className="flex flex-col h-full border-r border-slate-200">

      <div className="flex items-center gap-2 p-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 text-gray-700 bg-white rounded-md input input-bordered"
          type="text"
          placeholder="Search..."
        />
        <button className="text-gray-600 bg-gray-200 btn hover:bg-slate-400">
          <MdOutlineSearch className="w-6 h-6" />
        </button>
      </div>

      <div className="px-2 divider"></div>

      <OtherUsers users={filteredUsers} />

      <div className="p-2 mt-auto">
        <button
          onClick={logoutHandler}
          className="w-full text-gray-500 bg-white btn btn-sm"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;