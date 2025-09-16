import { FormControlLabel, Checkbox, Box } from '@mui/material';
import DragIndicatorOutlinedIcon from '@mui/icons-material/DragIndicatorOutlined';
import { useEffect, useRef } from 'react';
import {
    draggable,
    dropTargetForElements,
} from '@atlaskit/pragmatic-drag-and-drop/element/adapter';
import { getReorderDestinationIndex } from '@atlaskit/pragmatic-drag-and-drop-hitbox/util/get-reorder-destination-index';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import { extractClosestEdge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge';
import type { Task } from '../types';

interface DraggableTaskProps {
    task: Task;
    index: number;
    tasks: Task[];
    setTasks: (tasks: Task[]) => void;
    selectedTasks: string[];
    onTaskToggle: (taskId: string) => void;
}

export const DraggableTask = ({ task, index, tasks, setTasks, selectedTasks, onTaskToggle }: DraggableTaskProps) => {
    // Duas referências: uma para o elemento principal e uma para a "alça"
    const elementRef = useRef(null);
    const dragHandleRef = useRef(null);

    useEffect(() => {
        const element = elementRef.current;
        const dragHandle = dragHandleRef.current;

        if (!element || !dragHandle) return;

        return combine(
            draggable({
                element: element,       // O elemento que será movido
                dragHandle: dragHandle, // O elemento que INICIA o arraste
                getInitialData: () => ({ taskId: task.id, index }),
            }),
            dropTargetForElements({
                element: element,
                onDrop: ({ source, self }) => {
                    const closestEdge = extractClosestEdge(self.data);
                    const startIndex = source.data.index as number;
                    const indexOfTarget = self.data.index as number;
                    const finishIndex = getReorderDestinationIndex({
                        startIndex,
                        indexOfTarget,
                        closestEdgeOfTarget: closestEdge,
                        axis: 'vertical',
                    });

                    if (startIndex === finishIndex) return;

                    const newTasksList = [...tasks];
                    const [movedTask] = newTasksList.splice(startIndex, 1);
                    newTasksList.splice(finishIndex, 0, movedTask);

                    setTasks(newTasksList);
                },
            })
        );
    }, [index, tasks, setTasks, task.id]);

    return (
        <Box
            ref={elementRef}
            sx={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: 1,
                '&:hover': {
                    backgroundColor: 'rgba(0, 0, 0, 0.04)',
                    borderRadius: 1,
                },
            }}
        >
            <FormControlLabel
                control={
                    <Checkbox
                        checked={selectedTasks.includes(task.id)}
                        onChange={() => onTaskToggle(task.id)}
                        name={`task-${task.id}`}
                    />
                }
                label={task.name}
                sx={{ flexGrow: 1 }}
            />
            <Box
                ref={dragHandleRef}
                sx={{
                    cursor: 'grab',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '4px',
                }}
            >
                <DragIndicatorOutlinedIcon color="disabled" />
            </Box>
        </Box>
    );
};