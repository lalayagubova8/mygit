import { useState } from "react";
import Header from "./components/Header";
import Search from "./components/Search";
import Users from "./components/Users";
import Preloader from "./components/Preloader";
import axios from "axios";

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(""); 

  const getUsers = (comingkey) => {
    setLoading(true); 
    setErrorMessage(""); 

    axios
      .get(`https://api.github.com/search/users?q=${comingkey}`)
      .then((res) => {
        if (res.data.items.length === 0) {
          setErrorMessage("There is no user");
          setUsers([]); 
        } else {
          setUsers(res.data.items); 
        }
        setLoading(false);
      })
      .catch(() => {
        setErrorMessage("There was an error fetching the data"); 
        setLoading(false); 
      });
  };

  return (
    <div>
      <Header />
      <Search comingData={getUsers} checkData={users} />

      {loading ? (
        <Preloader />
      ) : errorMessage ? (
        <div className="text-center mt-3">{errorMessage}</div> 
      ) : (
        <Users usersdata={users} />
      )}
    </div>
  );
};

export default App;


