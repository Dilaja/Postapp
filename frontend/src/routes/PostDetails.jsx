import { useLoaderData,Link } from "react-router-dom";
import Modal from '../components/Modal';
import classes from './PostDetails.module.css';
function PostDetails(){
const post=useLoaderData();
if (!post){
    return (
        
        <Modal>
        <main className="{classes.Data}">
        <h1>Could not find post</h1>
        <p>Unfortunately,the requested post could not be found</p>4
        <p>
        <link to=".." className={classes.btn}>
        Ok
        </link>
        </p>
        </main>
        </Modal>
        
    );
}
return(
    <Modal>
        <main className={classes.details}>
            <p className={classes.author}>{post.author}</p>
            <p className={classes.text}>{post.body}</p>
        </main>
    </Modal>
);
}

export default PostDetails;

export async function loader({params}) {
    const response=await fetch('http://localhost:3002/posts/' + params.postId);
    const resData=await response.json();
    return resData.post;
}