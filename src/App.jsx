// //Build a React app that fetches users using Axios, displays them using routing, and passes user ID via URL params.
// import React from 'react'
// import User from  "./components/User"
// import Userlist from "./components/Userlist"
// import {Routes, Route} from "react-router-dom"

// const App = () => {
//   return (
//    <Routes >
//     <Route path='/' element={<Userlist/>}/>
//     <Route path='/user/:id' element={<User/>}/>
//    </Routes>
//   )
// }

// export default App


import React from 'react'

const App = () => {
  return (
    <div>
      <h2>Welcome to the User Management App</h2>
      <p>Please use the navigation to view users.</p>
      
    </div>
  )
}

export default App

