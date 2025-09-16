// export default function Extend({task}) {
//   return <h4 className="student" style={{fontWeight:600}}>Task : {task}</h4>;
// }

export default function Extend({ task, isDone }) {
  const taskStyle = {
    color: "purple",
    backgroundColor: "rgba(241, 163, 241, 1)",
    borderRadius: "8px",
    margin: "8px",
    padding: "8px",
    border: "2px solid #fff452",
  };

  // if (isDone) {
  //   return <h4 style={taskStyle}>Done : {task}</h4>;
  // } else {
  //   return <h4 style={taskStyle}>Pending : {task}</h4>;
  // }

  // let taskList;

  // if (isDone) {
  //   taskList = <h4 style={taskStyle}>Done : {task}</h4>;
  // } else {
  //   taskList = <h4 style={taskStyle}>Pending : {task}</h4>;
  // }
  // return taskList;

  return isDone ? (
    <h5 style={taskStyle}>Done : {task}</h5>
  ) : (
    <h5 style={taskStyle}>Pending : {task}</h5>
  );

  // return isDone && <h4 style={taskStyle}>Done : {task}</h4>;
  // If left side is true execute right side .

  // return isDone || <h4 style={taskStyle}>Pending : {task}</h4>;
  // If left side is false execute right side .
}
