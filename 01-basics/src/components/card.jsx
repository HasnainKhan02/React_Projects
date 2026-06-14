import React from 'react'

const card = (props) => {
  return (
    <div>
      <div className="card">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvreeUcoHnqLfbd0C2LpGZBT7l_e9o2TBFKw&s" alt="" />
        <div className="desc">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit.
        </div>
        <div className="button">
          <button>
            View Profile
          </button>
        </div>

      </div>
    </div>
  )
}

export default card
