import React, { useContext } from 'react'
import UserContext from './context/UserContext'

const App = () => {

  const sharedData = useContext(UserContext)
  return (
    <>
      <h1>Hello from {sharedData.user.username}</h1>
    </>
  )
}

export default App