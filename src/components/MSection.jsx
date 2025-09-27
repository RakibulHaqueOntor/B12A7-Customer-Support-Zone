import React, { Suspense } from 'react';
import Container from './Container';
import CustomerTickets from './CustomerTickets';
import TicketStatus from './TicketStatus';




const MSection = ({ AddTask, completeTask, tasks, tickets, resolved }) => {




    return (
        <>
        <Container>
            <div className='grid gap-5 grid-cols-12 py-10 '>
            <Suspense fallback={<div  className='grid col-span-12 md:col-span-9 justify-center items-center'><span className="loading loading-spinner loading-xl"></span></div>}>
                <CustomerTickets tickets={tickets} AddTask={AddTask}></CustomerTickets>
            </Suspense>
            <TicketStatus resolved={resolved} completeTask={completeTask} tasks={tasks}></TicketStatus>
            </div>
        </Container>
        </>
    );
};

export default MSection;