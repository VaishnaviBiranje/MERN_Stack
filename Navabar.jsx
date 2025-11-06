import React from 'react'
import { NavLink } from 'react-router-dom'

const Navabar = () => {
  return (
    <div>
     <ul style={{display:'flex',textDecoration:"none" }}>
      <NavLink style={{marginLeft:"20px"}} to="/useState"><li>UseState</li></NavLink>
      <NavLink style={{marginLeft:"20px"}} to="/useEffect"><li>UseEffect</li></NavLink>
      <NavLink style={{marginLeft:"20px"}} to="/useRef"><li>UseRef</li></NavLink>
      <NavLink style={{marginLeft:"20px"}}to="/useMemo"><li>UseMemo</li></NavLink>
    </ul>
    </div>
  )
}

export default Navabar
