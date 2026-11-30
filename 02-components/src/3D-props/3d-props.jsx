import React from 'react'

const Props = ({ user, age,img }) => {

  console.log(user, age)

  return (
    <div className="props">
      <img
        src={img}
        alt="3D profile"
      />

      <h1>{user} {age}</h1>

      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit.
      </p>

      <button>View Profile</button>
    </div>
  )
}

export default Props
