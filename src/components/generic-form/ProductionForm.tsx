import { useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';

import { TaskSelection } from './container/TaskSelection';
import { TaskManager } from './container/TaskManager';
import type { ProductionFormData } from './types';

import { useCreateTask, useDeleteTask } from '../../modules/tasks/hooks/mutations';

export const ProductionForm = () => {
    const [formData, setFormData] = useState<Omit<ProductionFormData, 'selectedTasks'>>({
        orderProduction: '',
        productName: '',
        quantity: 0,
    });
    const [selectedTasks, setSelectedTasks] = useState<string[]>([]);
    const [showTaskManager, setShowTaskManager] = useState(false);
    const [newTaskContent, setNewTaskContent] = useState('');

    const { mutate: createTask, isPending: isCreating } = useCreateTask();
    const { mutate: deleteTask, isPending: isDeleting } = useDeleteTask();

    const handleFormChange = (field: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [field]: e.target.value }));
    };

    const handleTaskToggle = (taskId: string) => {
        setSelectedTasks(prev =>
            prev.includes(taskId)
                ? prev.filter(id => id !== taskId)
                : [...prev, taskId]
        );
    };


    const handleCreateTask = () => {
        if (!newTaskContent.trim()) return;

        createTask(
            { name: newTaskContent },
            {
                onSuccess: () => {
                    setNewTaskContent('');
                }
            }
        );
    };

    const handleDeleteTask = (taskId: string) => {

        deleteTask(taskId);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalData: ProductionFormData = {
            ...formData,
            quantity: Number(formData.quantity),
            selectedTasks,
        };
        console.log('Dados Finais para Enviar:', finalData);

    };

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
                Ordem de Produção
            </Typography>

            <TextField
                label="Ordem de Produção"
                value={formData.orderProduction}
                onChange={handleFormChange('orderProduction')}
                fullWidth
                margin="normal"
            />
            <TextField
                label="Nome do Produto"
                value={formData.productName}
                onChange={handleFormChange('productName')}
                fullWidth
                margin="normal"
            />
            <TextField
                label="Quantidade"
                type="number"
                value={formData.quantity}
                onChange={handleFormChange('quantity')}
                fullWidth
                margin="normal"
            />

            <hr style={{ margin: '24px 0' }} />

            <TaskSelection
                selectedTasks={selectedTasks}
                onTaskToggle={handleTaskToggle}
            />

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
                <Button
                    variant="outlined"
                    onClick={() => setShowTaskManager(!showTaskManager)}
                >
                    {showTaskManager ? 'Fechar Gerenciador' : 'Gerenciar Tarefas'}
                </Button>
            </Box>


            {showTaskManager && (
                <TaskManager
                    show={showTaskManager}
                    onToggle={() => setShowTaskManager(false)}
                    newTaskContent={newTaskContent}
                    onNewTaskContentChange={setNewTaskContent}
                    onCreateTask={handleCreateTask}
                    onDeleteTask={handleDeleteTask}
                    isCreating={isCreating}
                    isDeleting={isDeleting}
                />
            )}

            <Button
                type="submit"
                variant="contained"
                color="primary"
                size="large"
                sx={{ mt: 3 }}
            >
                Criar Ordem
            </Button>
        </Box>
    );
};