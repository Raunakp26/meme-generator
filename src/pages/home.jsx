import {React} from 'react'
import { useEffect,useState } from 'react';
import Memecard from '../components/memecard'
import { getAllmemes } from '../api/meme';

const Home=()=>{
  const [data,SetData]=useState([]);


    useEffect(()=>{
      getAllmemes().then((memes)=>SetData(memes.data.memes));
    },[]);
    
    return (
            <div class="row" >
              { data.map((el)=>(<Memecard img={el.url} Title={el.name}/>)
              )}         
            </div>
        );
    
}
export default Home;