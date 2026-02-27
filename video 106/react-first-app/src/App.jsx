import Navbar from "./Navbar"
import Footer from "./Footer"
import Cards from "./Cards"

function App() {

  return (
    <>
      <Navbar />
      <div className="cards"> 
        <Cards title="Card 1" description=" Card 1 desc" />
        <Cards  title="Card 2" description=" Card 2 desc"/>
        <Cards title="Card 3" description="Card 3 desc" /></div>
      <Footer />
    </>
  )
}

export default App
