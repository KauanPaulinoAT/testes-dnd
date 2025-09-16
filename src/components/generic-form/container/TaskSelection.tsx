
import { Box, Typography, FormGroup } from '@mui/material';
import { useTasks } from '../../../modules/tasks';
import type { TaskSelectionProps, Task } from '../types';
import { DraggableTask } from './DraggableTask';
import { useEffect, useState } from 'react';

export const TaskSelection = ({ selectedTasks, onTaskToggle }: TaskSelectionProps) => {
    const { data: tasksResult, isLoading } = useTasks();
    const [orderedTasks, setOrderedTasks] = useState<Task[]>([]);

    useEffect(() => {
        if (tasksResult && tasksResult.tasks) {
            setOrderedTasks(tasksResult.tasks);
        }
    }, [tasksResult]);

    if (isLoading) {
        return <Typography>Carregando tasks...</Typography>;
    }

    return (
        <>
            <Typography variant="h6" gutterBottom>
                Tasks Associadas ({selectedTasks.length} selecionadas)
            </Typography>

            <Box sx={{ mb: 3 }}>
                {orderedTasks.length > 0 ? (
                    <FormGroup>
                        {orderedTasks.map((task, index) => (
                            <DraggableTask
                                key={task.id}
                                task={task}
                                index={index}
                                selectedTasks={selectedTasks}
                                onTaskToggle={onTaskToggle}
                                tasks={orderedTasks}
                                setTasks={setOrderedTasks}
                            />
                        ))}
                    </FormGroup>
                ) : (
                    <Typography variant="body2" color="text.secondary">
                        Nenhuma task disponível
                    </Typography>
                )}
            </Box>
        </>
    );
};