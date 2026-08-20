import { useState,useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import TaskCard from './components/TaskCard'

function App(){
  const [tasks,setTasks]=useState(()=>{
    const saved=localStorage.getItem('tasks')
    if(saved){
      return JSON.parse(saved)
    }
    return[
      {id:1,title:'学习React组件通信',status:'doing'},
      {id:2,title:'搭建Spring Boot后端',status:'todo'},
      {id:3,title:'完成Docker部署',status:'done'},
    ]
  })

  useEffect(()=>{
    localStorage.setItem('tasks',JSON.stringify(tasks))
  },[tasks])

    const [newTitle,setNewTitle]=useState('')
    function handleAddTask(){
      if(newTitle.trim()==='') return
      const newTask={
        id:Date.now(),
        title:newTitle,
        status:'todo'
      }
      setTasks([...tasks,newTask])
      setNewTitle('')
    }

    function handleToggleStatus(id){
        setTasks(prevTasks=>
        prevTasks.map(task=>
          task.id===id
          ?{
            ...task,
            status:task.status==='todo'?'doing'
                  :task.status==='doing'?'done'
                  :'todo'
          }
          :task
        )
      )
    }
    function handleDeleteTask(id){
        setTasks(prevTasks=>prevTasks.filter(task=> task.id !==id))
      }

  return(
    <div className="app-container">
      <Header/>

      <div className="add-task-area">
        <input
          type="text"
          placeholder="请输入新任务......"
          className="task-input"
          value={newTitle}

          onChange={(e)=>setNewTitle(e.target.value)}
          onKeyDown={(e)=>{
            if(e.key === 'Enter'){
              handleAddTask()
            }
          }} 
          />
          <button className="add-btn" onClick={handleAddTask}>添加任务</button>
      </div>
      
      <div className="kanban-board">
        {/* todo */}
        <div className="kanban-column">
          <div className="column-header">
            <span>📋 待办</span>
            <span className="column-count">
              {tasks.filter(task=>task.status==='todo').length}
            </span>
          </div>
          <div className="column-tasks">
            {tasks
               .filter(task=>task.status==='todo')
               .map(task=>(
                <TaskCard
                  key={task.id}
                  title={task.title}
                  status={task.status}
                  onToggle={()=>handleToggleStatus(task.id)}
                  onDelete={()=>handleDeleteTask(task.id)}
                  />
               ))}
          </div>
        </div>

        {/* doing */}
      <div className="kanban-column">
        <div className="column-header">
          <span>🔄 进行中</span>
          <span className="column-count">
            {tasks.filter(task=>task.status=='doing').length}
          </span>
        </div>
        <div className="column-tasks">
           {tasks
              .filter(task=>task.status==='doing')
              .map(task=>(
                <TaskCard
                  key={task.id}
                  title={task.title}
                  status={task.status}
                  onToggle={()=>handleToggleStatus(task.id)}
                  onDelete={()=>handleDeleteTask(task.id)}
                  />
              ))}
        </div>
      </div>
      
       {/* done */}
      <div className="kanban-column">
        <div className="column-header">
          <span>✅ 已完成</span>
          <span className="column-count">
            {tasks.filter(task=>task.status=='done').length}
          </span>
        </div>
        <div className="column-tasks">
           {tasks
              .filter(task=>task.status==='done')
              .map(task=>(
                <TaskCard
                  key={task.id}
                  title={task.title}
                  status={task.status}
                  onToggle={()=>handleToggleStatus(task.id)}
                  onDelete={()=>handleDeleteTask(task.id)}
                  />
              ))}
        </div>
      </div>
      </div>
    </div>
  )
}

export default App