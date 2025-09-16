import {
    Button,
    Box,
    Typography,
    Paper,
    IconButton,
    List,
    ListItem,
    ListItemText,
    ListItemSecondaryAction,
    FormControl,
    InputLabel,
    Input
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { useTasks } from '../../../modules/tasks';
import type { TaskManagerProps } from '../types';

export const TaskManager = ({
    show,
    onToggle,
    newTaskContent,
    onNewTaskContentChange,
    onCreateTask,
    onDeleteTask,
    isCreating,
    isDeleting
}: TaskManagerProps) => {
    const { data: tasks } = useTasks();

    return (
        <Box sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">
                    Gerenciar Tasks
                </Typography>
                <Button
                    variant="outlined"
                    size="small"
                    startIcon={<AddIcon />}
                    onClick={onToggle}
                >
                    {show ? 'Ocultar' : 'Gerenciar Tasks'}
                </Button>
            </Box>

            {show && (
                <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
                    <Typography variant="subtitle1" gutterBottom>
                        Adicionar Nova Task
                    </Typography>
                    
                    <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start', mb: 2 }}>
                        <FormControl sx={{ flexGrow: 1 }}>
                            <InputLabel htmlFor="new-task-input">Nova Task</InputLabel>
                            <Input
                                id="new-task-input"
                                value={newTaskContent}
                                onChange={(e) => onNewTaskContentChange(e.target.value)}
                                placeholder="Digite o conteúdo da nova task"
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        onCreateTask();
                                    }
                                }}
                            />
                        </FormControl>
                        <Button
                            variant="contained"
                            disabled={isCreating || !newTaskContent.trim()}
                            sx={{ mt: 1 }}
                            onClick={onCreateTask}
                        >
                            {isCreating ? 'Criando...' : 'Adicionar'}
                        </Button>
                    </Box>

                    <Typography variant="subtitle1" gutterBottom>
                        Tasks Existentes
                    </Typography>
                    
                    {tasks && tasks.tasks.length > 0 ? (
                        <List dense>
                            {tasks.tasks.map((task) => (
                                <ListItem key={task.id} divider>
                                    <ListItemText
                                        primary={task.name}
                                    />
                                    <ListItemSecondaryAction>
                                        <IconButton
                                            edge="end"
                                            color="error"
                                            size="small"
                                            onClick={() => onDeleteTask(task.id)}
                                            disabled={isDeleting}
                                            aria-label="delete"
                                        >
                                            <DeleteIcon />
                                        </IconButton>
                                    </ListItemSecondaryAction>
                                </ListItem>
                            ))}
                        </List>
                    ) : (
                        <Typography variant="body2" color="text.secondary">
                            Nenhuma task encontrada. Crie uma nova task acima.
                        </Typography>
                    )}
                </Paper>
            )}
        </Box>
    );
};
