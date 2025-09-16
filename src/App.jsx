import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Extend from "./Create";
import Actor from "./actor";
import Singers from "./Singer";

function App() {
  const [count, setCount] = useState(0);

  const actors = [
    "Bulbul Ahmed",
    "Golam Mustafa",
    "Abul Hayat",
    "Aly Zaker",
    "A.T.M. Shamsuzzaman",
    "Shamima Nazneen",
    "Dolly Zaker",
    "Intekhab Dinar",
    "Shampa Reza",
    "Kazi Shahnoor",
  ];

  const singers = [
    {
      id: 1,
      name: "Runa Laila",
      age: 72,
    },
    {
      id: 2,
      name: "Sabina Yasmin",
      age: 71,
    },
    {
      id: 3,
      name: "Asif Akbar",
      age: 57,
    },
    {
      id: 4,
      name: "Rezwana Choudhury Bannya",
      age: 71,
    },
    {
      id: 5,
      name: "Tahsan Khan",
      age: 42,
    },
    {
      id: 6,
      name: "Hridoy Khan",
      age: 44,
    },
    {
      id: 7,
      name: "Fuad al Muqtadir",
      age: 45,
    },
    {
      id: 8,
      name: "Shafin Ahmed",
      age: 58,
    },
    {
      id: 9,
      name: "Arnob",
      age: 47,
    },
    {
      id: 10,
      name: "Minar Rahman",
      age: 35,
    },
  ];

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <Person></Person>
      <Extend task="Learning React" isDone={true}></Extend>
      <Extend task="Eating Rice" isDone={false}></Extend>
      <Extend task="Taking Shower" isDone={false}></Extend>
      <Salami amount="490" eid="Eidul Fitor"></Salami>
      <Salami amount="790" eid="Eidul Azha"></Salami>
      <Player name="Tamim" runs="3580"></Player>
      <Player name="Musfiq" runs="2890"></Player>
      <Student name="Raj" depart="Engine"></Student>
      <Student name="Sye" depart="Mechanic"></Student>
      <Developer tech="JS" name="Man"></Developer>
      <Developer tech="Php" name="Women"></Developer>
      {actors.map((actor) => (
        <Actor name={actor}></Actor>
      ))}
      {
        // singers.map(singer=> <Singers name={singer.name} age={singer.age}></Singers>)
        singers.map(singer=> <Singers key={singer.id} singer={singer}></Singers>)
      }
    </>
  );
}

function Salami({ eid = "holiday", amount = 0 }) {
  return (
    <div
      style={{
        margin: "8px",
        color: "gay",
        borderRadius: "8px",
        border: "2px solid darkgreen",
        backgroundColor: "#ff75f42e",
      }}
    >
      <h4>Salami For : {eid}</h4>
      <h4>Amount : {amount}</h4>
    </div>
  );
}

function Player({ name, runs }) {
  // console.log(props);
  return (
    <div className="student">
      <h3>Name : {name}</h3>
      <h4>Runs : {runs}</h4>
    </div>
  );
}

export default App;

function Student(attribute) {
  // console.log(attribute);

  return (
    // First Technic To Apply CSS
    <div className="student">
      <h4>Name: {attribute.name}</h4>
      <h4>Department: {attribute.depart}</h4>
    </div>
  );
}

function Person() {
  const age = 25;
  const name = "Yu";

  const personStyle = {
    color: "Purple",
    fontSize: "20px",
  };

  return (
    // Second Technic To Apply CSS
    <h3 style={personStyle}>
      I am a {name} . I am {age} years old.
    </h3>
  );
}

function Developer(props) {
  // console.log(props);

  return (
    // Third Technic To Apply CSS
    <div
      style={{
        color: "blue",
        margin: "10px",
        borderRadius: "12px",
        border: "2px solid purple",
      }}
    >
      <h4>Developer : {props.name}</h4>
      <h5>Technology : {props.tech}</h5>
    </div>
  );
}
