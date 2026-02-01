import React from 'react';

function Students(props) {
  return (
    <div className="student-card">
      <h2>Họ tên: {props.name}</h2>
      <h3>Lớp: {props.className}</h3>
      <p>Sở thích: {props.hobby}</p>
      <p>Tuổi: {props.age}</p>
    </div>
  );
}

export default Students;
