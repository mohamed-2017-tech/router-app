import React from 'react'
import {Link,Outlet} from 'react-router-dom'
function User() {
    console.log("malek");
    
  return (
    <div>
        <h1>User</h1>
         <nav>
       <Link to="profile">Profile</Link>
       <Link to="account">Account</Link>
     </nav>
      <div>
       <Outlet />
     </div>
    </div>

  )
}

export default User