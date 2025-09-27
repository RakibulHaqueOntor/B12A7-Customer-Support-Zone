import { useState, useEffect} from 'react'
import '@fortawesome/fontawesome-free/css/all.min.css';

import './App.css'
import Footer from './components/Footer'
import Banner from './components/Banner'
import MSection from './components/MSection'
import Navbar from './components/Navbar'
import { ToastContainer, toast } from 'react-toastify';




const fetchTicket = async () => {
  const res = await fetch("/customerTicketsData.json");
  return res.json()
}



function App() {


  const [tickets, setTickets] = useState([]);
    // console.log(tickets)
  const [tasks, setTasks] = useState([]);
  const [resolved, setResolved] = useState([]); 


  useEffect(() => {
    fetchTicket().then((data) => setTickets(data));
  }, []);

  const AddTask = (ticket) => {
    setTasks((prev) => [...prev, ticket]);
    toast(`Added "${ticket.title}" to Task Status!!`);
    setTickets((prev) => prev.filter((t) => t.id !== ticket.id));

  };
  const completeTask = (completedTask) => {
    setTasks((prev) => prev.filter((t) => t.id !== completedTask.id));
     setResolved((prev) => [...prev, completedTask]); 
    toast.success(`Completed "${completedTask.title}"👏!`);
  };


  return (
    <>
      <header>
        <nav className='shadow-sm'>
            <Navbar></Navbar>
        </nav>

          <section className='bg-[#F5F5F5]'>
          <Banner tasks={tasks} resolved={resolved}></Banner>
          </section>
      </header>

      <main className='bg-[#F5F5F5]'>
          <MSection resolved={resolved} tickets={tickets} completeTask={completeTask} tasks={tasks} AddTask={AddTask} ></MSection>
      </main>
          <Footer></Footer>
          
          <ToastContainer />

    </>
  )
}

export default App
