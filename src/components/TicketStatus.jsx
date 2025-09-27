import React from 'react';

const TicketStatus = ({tasks, completeTask, resolved}) => {
    return (
        <div className=' col-span-12 md:col-span-3'>
            <div className='task-status-container mb-10'>
                <h2 className='mb-3 font-semibold text-2xl text-[#34485A]'>Task Status</h2>
                <div id='task-status-card' className="space-y-3">

                        {tasks.length === 0 ? (
                            <p className='text-[#627382]'>Select a ticket to add to Task Status</p>
                        ) : (
                            tasks.map((task, idx) => (
                            <div key={idx} className="card bg-base-100 card-xs shadow-sm">
                                <div className="card-body">
                                <h2 className="card-title">{task.title}</h2>
                                <div className="justify-end card-actions">
                                    <button onClick={()=> completeTask(task)} className="btn w-full bg-[#02A53B] text-white">Complete</button>
                                </div>
                                </div>
                            </div>
                            ))
                        )}

                </div>
            </div>
            <div className='resolved-task-container'>
                <h2 className='mb-3 font-semibold text-2xl text-[#34485A]'>Resolved Task</h2>
                <div id='resolved-task-card' className="space-y-3">
                    {resolved.length === 0 ? (
                        <p className='text-[#627382]'>No resolved tasks yet.</p>
                    ) : (
                        resolved.map((task) => (
                        <div key={task.id} className="card bg-[#E0E7FF] card-xs shadow-sm">
                            <div className="card-body">
                            <h2 className="card-title">{task.title}</h2>
                            </div>
                        </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default TicketStatus;