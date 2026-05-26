import { useState } from 'react';
import {Outlet} from 'react-router-dom';
import PostsList from '../components/PostsList';
//import MainHeader from '../components/MainHeader';

function Posts() {
  const [modalIsVisible,setModalIsVisible]=useState(false);


  return(
    <>
   <Outlet/>
<main>
<PostsList 

/>
</main>
</>
  );

}

export default Posts;

export async function loader(){
   const  response=await fetch('http://localhost:3002/posts');
   const resData=await response.json();
   return resData.posts;
}
