import React from 'react';

const PrintData = ({ collegeData }) => {
  if (!Array.isArray(collegeData)) {
    return <p>No college data available.</p>;
  }

  return (
    <div>
      <h1>College Information</h1>
      {collegeData.map((clg, clgIndex) => (
        <div key={clgIndex}
        style={{backgroundColor:"yellow", border:"3px solid black",boxShadow:"initial" , borderRadius:"5PX" ,padding:"10px", margin:"20px"}}>
          <h3>Name: {clg.name}</h3>
          <h3>City: {clg.city}</h3>
          <h3>Website: {clg.website}</h3>
          <h3>Students:</h3>
          <ul>
            {Array.isArray(clg.student) && clg.student.map((stu, stuIndex) => (
              <li key={stuIndex}>
                <h4>Name: {stu.name}</h4>
                <h4>Age: {stu.age}</h4>
                <h4>Email: {stu.email}</h4>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default PrintData;
