import React, { Component, useState } from "react";
import "./styles.css";
import CustomInput from "./components/CustomInput";
import Button from "./components/Button";
import { useNavigate } from "react-router-dom";

export default function Signin(){
  const [state, setState] = useState({
    name: "",
    email: ""
  });

  const navigate = useNavigate();

  const handleChange = e => {
    setState({ ...state, [e.currentTarget.id]: e.currentTarget.value });
  };



  const handleSubmit = (e) => {
    e.preventDefault();

    const str = `\n${state.name}, ${state.email}`;

    window.api.writeFile(str);
    navigate("/app")
  }

    return (
      <div className="App">
        <form className="form" onSubmit={handleSubmit}>
          <CustomInput
            labelText="Name"
            id="name"
            formControlProps={{
              fullWidth: true
            }}
            handleChange={handleChange}
            type="text"
          />
          <CustomInput
            labelText="Email"
            id="email"
            formControlProps={{
              fullWidth: true
            }}
            handleChange={handleChange}
            type="text"
          />
          <Button type="submit" color="primary">Play</Button>
        </form>
      </div>
    );

}
