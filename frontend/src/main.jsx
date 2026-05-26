import React from 'react'
import ReactDOM from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from 'react-router-dom';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Posts,{loader as postsLoader} from './routes/Posts.jsx'
import NewPost,{action as newPostAction} from './routes/NewPost.jsx';
import PostDetails,{loader as postDetailsLoader} from './routes/PostDetails.jsx';
import RootLayout from './routes/RootLayout.jsx';

const router=createBrowserRouter([
  {path:'/',element:<RootLayout/>,
    children:[
      {
        path: '/',
        element:<Posts/>,
        loader:postsLoader,
        children: 
        [
          {path:'/create-post',element:<NewPost/>,action:newPostAction},
          {path:'/:postId',element:<PostDetails/>,loader:postDetailsLoader}
        ],
      },
    ],
  },  
]);

ReactDOM.createRoot(document.getElementById('root')).render(
<React.StrictMode>
  <RouterProvider router={router}/>
</React.StrictMode>
)

