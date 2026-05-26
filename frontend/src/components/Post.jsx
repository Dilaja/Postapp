import {Link} from 'react-router-dom';
import Classes from './Post.module.css';
function Post({id,author,body}) {
   
return (
<li className={Classes.post}>
    <Link to={id}>
<p className={Classes.author}>{author}</p>
<p className={Classes.text}> {body}</p>
</Link>
</li>
);
}

export default Post;