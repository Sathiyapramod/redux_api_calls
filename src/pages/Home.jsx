import { useState } from "react";
import { useDispatch } from "react-redux";
import { setName, setPhone } from "../store/reducer/homeSlice";
import { useNavigate } from "react-router-dom";

function Home() {
  // declare a common dispatch for the Home component
  const dispatch = useDispatch();

  // declare a common variable for handling navigation
  const navigate = useNavigate();
  // initial setup for state variables
  const [personName, setPersonName] = useState("");
  const [phone, setPhoneNumber] = useState("");

  // handleClick

  const handleClick = () => {
    dispatch(setName(personName)); // 1st updation
    dispatch(setPhone(phone)); //2nd updation

    // perform navigation from home page to content page
    navigate("/content");
  };

  return (
    <div className="flex flex-col items-center">
      <div>
        <label className="p-1">Name of the Person</label>
        <br />
        <input
          type="text"
          placeholder="enter the name"
          className="border border-gray-400 p-2 rounded-lg max-w-40"
          onChange={(event) => setPersonName(event.target.value)}
        />
      </div>
      <div>
        <label className="p-1">Phone Number</label>
        <br />
        <input
          type="text"
          placeholder="enter your phone number "
          className="border border-gray-400 p-2 rounded-lg max-w-40"
          onChange={(event) => setPhoneNumber(event.target.value)}
        />
      </div>
      <button
        onClick={handleClick}
        className="border border-gray-200 rounded-sm w-25 mt-3 p-2 bg-sky-600 text-white font-bold"
      >
        Submit
      </button>
    </div>
  );
}

export default Home;
