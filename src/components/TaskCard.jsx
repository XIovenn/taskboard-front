import './TaskCard.css'

function TaskCard({title,status,onToggle,onDelete}){
    return(
        <div className="task-card">
            <button className="delete-btn" onClick={onDelete} title="删除任务">
                ✕
            </button>

            <div className="task-left">
                <h4>{title}</h4>
            </div>
            
            <div className="task-right">
                <span className={`status-badge ${status}`} onClick={onToggle}>
                    {status === 'todo'&&'📋 待办'}
                    {status === 'doing'&&'🔄 进行中'}
                    {status === 'done'&&'✅ 已完成'}
                </span>
            </div>
        </div>
    )
}

export default TaskCard;