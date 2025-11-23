import React, { Component } from 'react';
import { BounceLoader } from "react-spinners";

class Preloader extends Component {
  render() {
    return (
      <div className='d-flex align-items-center justify-content-center' style={{ height: "100vh" }}>
        <BounceLoader size={200} color="orange" />
      </div>
    );
  }
}

export default Preloader;
