import React, { useState } from "react";

const SingleUser = ({ userProp }) => {
  const [loading, setLoading] = useState(false); 
  const [hovered, setHovered] = useState(false); 

  const handleGoProfile = () => {
    setLoading(true);
    window.location.href = userProp.html_url; 
  };

  return (
    <div
      className="col-12 col-sm-6 col-md-4"
      onMouseEnter={() => setHovered(true)} 
      onMouseLeave={() => setHovered(false)} 
      style={{
        marginBottom: "20px", 
        perspective: "1000px", 
      }}
    >
      <div
        className="card"
        style={{
         
          borderRadius: "10px", 
          overflow: "hidden", 
        }}
      >
        <img
          src={userProp.avatar_url}
          className="card-img-top"
          alt={userProp.login}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover", 
            borderRadius: "10px", 
          }}
        />

        <div
          className="card-body"
          style={{
            position: "absolute",
            bottom: "0",
            left: "0",
            width: "100%",
            padding: "20px",
            backgroundColor: "#fff",
            borderTop: "1px solid #ddd",
            transform: hovered ? "translateY(0)" : "translateY(100%)", 
            transition: "transform 0.5s", 
            textAlign: "center",
          }}
        >
          <h5 className="card-title">{userProp.login}</h5>
          <p className="card-text">{userProp.id}</p> 
          <button
            className="btn btn-dark"
            onClick={handleGoProfile}
            disabled={loading}
          >
            {loading ? "Loading..." : "Go Profile"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleUser;






