import './App.css'
import {NavBar} from "./components/NavBar.jsx"; 
import {Hero} from "./components/Hero.jsx";

function App() {

  return (
      <div className="h-dvh justify-start">
          <NavBar />
          <main><Hero /></main>
      </div>
  )
}

export default App
