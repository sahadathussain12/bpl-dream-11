import React from 'react';
import user from '../../assets/user 1.png'
import { FaFlag } from 'react-icons/fa';

const Aviableplayers = ({player}) => {
  console.log(player);
    return (
        <div >
            
            <div className=" card bg-base-100  shadow-sm">
  {/* <figure>
    <img
      src={player.image}
      alt="Shoes" />
  </figure> */}
  <figure className="w-full h-100 overflow-hidden">
  <img
    src={player.image}
    alt={player.name}
    className="w-full h-full object-cover"
  />
</figure>
  <div className="card-body">
    <h2 className="card-title"> <img src={user} alt="" />{player.name}</h2>

    <div className=' items-center gap-2'>
        <div className='flex items-center justify-between gap-2'>
            <FaFlag /> <p>{player.country}</p>
            <button className='btn btn-ghost'>{player.type}</button>
            


        </div>
             <div className="divider"></div>
    </div>

    <h2>{player.rating}</h2>
    <div className='flex  justify-between gap-4 font-bold items-center w-full'>
     <p className="flex-1">{player.batStyle}</p>
     <p className="flex-1 text-right">{player.bowlingStyle}</p>
    </div>
    <div className='card-actions justify-between'>
      <p>{player.price}</p>
      
    <button className='btn'>Choose Player</button>
    </div>
   
  </div>
</div>
        </div>
    );
};

export default Aviableplayers;