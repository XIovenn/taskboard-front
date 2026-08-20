import {useState} from 'react'
import './ProjectCard.css'

function ProjectCard({ title, desc }){
    const [likeCount,setLikeCount]=useState(0)
    
    function handleLike(){
        setLikeCount(likeCount+1)
    }

    return(
        <div className="project-card">
            <h3>{ title }</h3>
            <p>{ desc }</p>
            {/* 显示点赞数，并绑定点赞事件 */}
            <button onClick={handleLike} className="like-btn">
                💖 {likeCount}
            </button>
        </div>
    )
}

export default ProjectCard;