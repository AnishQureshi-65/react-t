
import React from 'react'
import { Bookmark } from 'lucide-react'

const Card2 = ({ img, user }) => {
  return (
    <div className="parent">
      <div className="Card2">

        <div className="top">
          <img src={img} alt="profile" />

          <button>
            Save <Bookmark size={18} />
          </button>
        </div>

        <div className="center">
          <h3>{user} <span>5 days ago</span></h3>
          <h2>Senior UI/UX Designer</h2>
               <div className="center-bottom">
                   <h4>Part Time</h4>
                   <h4>Senior Level</h4>
               </div>
        </div>

        <div className="bottom">
          <button>Apply Now</button>
        </div>

      </div>
    </div>
  )
}

export default Card2
