import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ReactBasics from './pages/ReactBasics.jsx'
import KanbanBoard from './pages/kanbanboard/KanbanBoard.jsx'


const App = () => {

  return (
    <Router>

      <Navbar />
      <div className={`primary`}>
      <Routes>
        <Route path="/" element={<ReactBasics />} />
        <Route path='/kanban' element={<KanbanBoard />} />
      </Routes>
      </div>
      <Footer />

    </Router>
  )

}
export default App