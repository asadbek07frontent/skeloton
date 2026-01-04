import { useEffect, useState } from 'react'

import './App.css'
import Skleton from './Skleton/Skleton';

function App() {
  const [data, setData] = useState([]);
  const [isSkleton, setSkleton] = useState(false)
  const total = 5

  useEffect(()=> {
    setSkleton(true)
    const fetchData = async() => {
      const infoData = await fetch("../public/data.json");
      const getData = await infoData.json();
      setTimeout(()=> {
        setData(getData);
        setSkleton(false)
      }, 2000)
    }
    fetchData()
  }, [])
  

  return (
    <>
        {/* <Skeleton height={80} baseColor="red" highlightColor="yellow"/> */}
     
     <div className='grid grid-cols-4 gap-2'>
      
      {isSkleton ? <Skleton/> : (
        <>
          {data?.map((item, id)=> (
          
            <div key={id} className='w-[250px] h-[300px] border rounded-md py-4'>
              <div className='w-full h-[100px] flex justify-center mb-5 overflow-hidden'>
                <img src={item?.image} alt="Images" />
              </div>
              <article className='px-6 mb-[10px]'>
                <h5 className='text-black line-clamp-2 mb-3 text-[17px] font-semibold '>{item?.title}</h5>
                <p className=' line-clamp-3 text-[13px] font-extralight text-gray-500'>{item.description}</p>
              </article>
              <article className=' flex items-center gap-1 px-6'>
                {
                  // console.log(Math.floor(item.rating.rate))
                  Array.from({length:total}).map((_, i)=>(
                    <img key={i} src={ i < Math.floor(item.rating.rate) ? '../public/succes.svg' : '../public/nosucces.svg'} alt="" />
                  ))

                }

                
              </article>
            </div>
          ))}
        </>
      )}
     </div>

    </>
  )
}

export default App
