import React, { useState } from "react";

export default function Photos() {
  let [photos] = useState([1, 2, 3, 4, 5, 6]);

  return (
    <div className="Photos">
      {photos.map(function (photo) {
        return <div className="Photos-item" key={photo}></div>;
      })}
    </div>
  );
}