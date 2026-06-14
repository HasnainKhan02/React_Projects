import React from 'react'
let formHandler = (e)=> {
  e.preventDefault()
console.log("Form Submitted")
}
const App = () => {
  return (
    <div>
      <form onSubmit={(e)=> {
        formHandler(e)
      }}>
        <input type="text" />
        <button>Click</button>
      </form>
    </div>
  )
}

export default App
