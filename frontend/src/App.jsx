import BackgroundVideo from "./components/BackgroundVideo"
import Header from "./components/Header"
import ScrollableContent from "./components/ScrollableContent"
import StickySidebar from "./components/StickySidebar"

function App() {
  return (
    <>
      <BackgroundVideo />
      <Header />
      <div className="page-container lg:flex lg:gap-16 xl:gap-24">
        <StickySidebar />
        <ScrollableContent />
      </div>
    </>
  )
}

export default App
