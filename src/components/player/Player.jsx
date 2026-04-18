import React, { use } from 'react';
import Aviableplayers from '../Aviableplayers/Aviableplayers';

const Player = ({loadData}) => {

    const PlayersData = use(loadData)
    console.log(PlayersData);
    return (
        <div className='container mx-auto my-[50px]'>
            {/* <h1>players : {PlayersData.length}</h1> */}

            <div className='flex items-center justify-between'>
                <p className='font-bold text-3xl'>Available Players</p>
                <div className='flex gap-2'>
                    <button className='btn btn-primary'>Available</button>
                    <button className='btn btn-primary'>Selected (0)</button>
                </div>
            </div>
         <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mt-10'>
               {
                PlayersData.map(player => <Aviableplayers player={player}></Aviableplayers>)
            }
         </div>
        </div>
    );
};

export default Player;