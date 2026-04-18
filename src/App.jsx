
import { Suspense } from 'react'
import './App.css'
import Banner from './components/banner/Banner'
import Navber from './components/Navber/Navber'
import Player from './components/player/Player'


const loadData = fetch('/Data.json').then(res=>res.json())




function App() {
  

  return (
    <>
    <Navber></Navber>
    <Banner></Banner>
    <Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
      <Player loadData={loadData}></Player>
    </Suspense>
    
    </>
  )
}

export default App
