import "./App.css";

export default function Singers({ singer }) {
  return (
    <h4
      className="student"
      style={{ color: "purple", border: "2px solid blue" }}
    >
      singer : {singer.name} age: {singer.age}
    </h4>
  );
}

// export default function Singers({name,age}) {
//           return <h4 className="student" style={{color:"purple",border:"2px solid blue"}}>singer : {name} age: {age}</h4>
// }
