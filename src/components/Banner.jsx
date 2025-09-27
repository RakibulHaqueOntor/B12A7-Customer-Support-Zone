import React from 'react';
import Container from './Container';

const Banner = ({tasks, resolved}) => {
    return (
        <>
        <Container>
        <div className=' flex flex-wrap gap-5 justify-between items-center py-10 px-1 bg-[#F5F5F5]'>
            <div className="in-progress flex-1 banner-gradient-left rounded-lg text-center text-white h-[250px] ">
                <div className="info banner-bg-image py-[80px] px-16">
                    <h2 className='text-2xl'>In-Progress</h2>
                    <h3 className='font-semibold text-6xl'>{tasks.length}</h3>
                </div>
            </div>
            <div className="resolved flex-1 banner-gradient-right rounded-lg text-center text-white h-[250px] ">
                <div className="info banner-bg-image py-[80px] px-16">
                    <h2 className='text-2xl '>Resolved</h2>
                    <h3 className='font-semibold text-6xl'>{resolved.length}</h3>
                </div>
            </div>
        </div>
        </Container>
        </>
    );
};

export default Banner;