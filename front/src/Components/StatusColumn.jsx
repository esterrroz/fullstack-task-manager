import React, { useState } from 'react';
import { Panel } from 'primereact/panel';
import TaskCard from './TaskCard'
import { Button } from 'primereact/button';
import { useSelector } from "react-redux"
import CreateTask from './CreateTask';


const StatusColumn = ({ status, projectId }) => {
    const taskIds = useSelector(store => store.tasks.ids);
    const taskEntities = useSelector(store => store.tasks.entities);
    const [showCreateTaskModal, setShowCreateTaskModal] = useState(false);
    
    console.log('StatusColumn rendering with:', { status, projectId, taskIds: taskIds.length });
    

    const tasksOnStatusAndProject = taskIds
        .filter(id => {
            const task = taskEntities[id];
            const match = task && String(task.projectId) === String(projectId) && task.status === status;
            if (match) {
                console.log('Task match:', task.title, task.projectId, task.status);
            }
            return match;
        })
        .map(id => taskEntities[id]);

    const itemTemplate = (task) => {
        return (
            <div style={{ paddingBottom: '0.5rem' }}>
                <TaskCard id={task._id} />
            </div>
        );
    };

    const handleAddTask = () => {
        setShowCreateTaskModal(true);
    };

    const handleCreateSuccess = () => {
        setShowCreateTaskModal(false);
    };

    const footer = () => {
        return (
            <Button 
                label="Add Task" 
                icon="pi pi-plus" 
                onClick={handleAddTask}
                style={{ width: '100%', backgroundColor: 'var(--cyan-900)' }}
                className="p-button-sm"
            />
        )
    }

    return (
        <div style={{ 
            maxHeight: '75vh',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <Panel 
                header={status} 
                footer={footer}
                style={{
                    borderRadius: '8px',
                    overflow: 'hidden',
                    height: '100%'
                }}
                pt={{
                    root: { style: { borderRadius: '8px', overflow: 'hidden' } },
                    header: { style: { 
                        backgroundColor: '#4a90a4', 
                        borderTopLeftRadius: '8px', 
                        borderTopRightRadius: '8px',
                        padding: '12px',
                        color: 'white',
                        fontWeight: 'bold'
                    }},
                    content: { style: { 
                        backgroundColor: '#f0f0f0', 
                        padding: '12px',
                        overflowY: 'auto',
                        flexGrow: 1,
                        minHeight: '300px'
                    }},
                    footer: { style: { 
                        backgroundColor: '#f0f0f0', 
                        borderBottomLeftRadius: '8px', 
                        borderBottomRightRadius: '8px',
                        padding: '8px'
                    }}
                }}
            >
                {tasksOnStatusAndProject.length === 0 ? (
                    <div style={{
                        textAlign: 'center',
                        padding: '40px 20px',
                        color: '#999',
                        minHeight: '150px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <p style={{ fontSize: '14px', margin: 0 }}>No tasks yet</p>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {tasksOnStatusAndProject.map((task) => (
                            <div key={task._id}>
                                {itemTemplate(task)}
                            </div>
                        ))}
                    </div>
                )}
            </Panel>

            {/* Create Task Modal */}
            {showCreateTaskModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 1000
                }}>
                    <CreateTask
                        projectId={projectId}
                        initialStatus={status}
                        onClose={() => setShowCreateTaskModal(false)}
                        onSuccess={handleCreateSuccess}
                    />
                </div>
            )}
        </div>
    );
}

export default StatusColumn