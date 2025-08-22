import Contacts from './components/Contacts'
import Experience from './components/Experience'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Project'
import Technologies from './components/Technologies'

function App() {
  return (
    <div className='overflow-x-hidden text-stone-300'>
      <div className='fixed inset-0 -z-10'>
        <div className="relative h-full w-full bg-slate-950">
          <div className="absolute bottom-0 left-[-20%] right-0 top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(255,0,182,.15),rgba(255,255,255,0))]"></div>
        <div className="absolute bottom-0 right-[-20%] top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(255,0,182,.15),rgba(255,255,255,0))]"></div></div>
      </div>
      <div className='container mx-auto px-8'></div>
      <Navbar />
      <Hero />
      <Technologies />
      <Projects />
      <Experience />
      <Contacts />
    </div>
  )
}

export default App
