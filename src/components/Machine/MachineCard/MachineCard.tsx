import { Link } from 'react-router-dom'
import { SectionContainer, SectionHeader } from '../../styled/pages';
import { Box, Typography, IconButton } from '@mui/material';
import type { IMachine } from '../../../@types/interfaces';
import { useEffect, useRef, useState } from 'react';
import {
    draggable,
    dropTargetForElements,
} from '@atlaskit/pragmatic-drag-and-drop/element/adapter';

import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

interface MachineCardProps {
    machine: IMachine;
}

export const MachineCard = ({ machine }: MachineCardProps) => {
    const cardRef = useRef<HTMLDivElement | null>(null);
    const dragRef = useRef<HTMLButtonElement | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        const dragEl = dragRef.current;
        const cardEl = cardRef.current;
        if (!dragEl || !cardEl) return;

        const cleanupDrag = draggable({
            element: dragEl,
            getInitialData: () => ({ machineId: machine.id }),
            onDragStart: () => setIsDragging(true),
            onDrop: () => setIsDragging(false),
        });

        const cleanupDrop = dropTargetForElements({
            element: cardEl,
            getData: () => ({ machineId: machine.id }),
        });

        return () => {
            cleanupDrag();
            cleanupDrop();
        };
    }, [machine.id]);

    return (
        <Link
            to={{
                pathname: `/machines/${machine.id}`,
            }}
        >
            <SectionContainer
                ref={cardRef}
                sx={{ transition: 'opacity 0.2s', opacity: isDragging ? 0.4 : 1 }}
            >
                <SectionHeader>
                    <Box sx={{ display: 'flex', gap: '8px', width: '300px', alignItems: 'center' }}>
                        <IconButton ref={dragRef} size="small" sx={{ cursor: 'grab' }}>
                            <DragIndicatorIcon />
                        </IconButton>
                        <Typography variant="body2" color="text.secondary">
                            {machine.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {machine.type}
                        </Typography>
                    </Box>
                </SectionHeader>
            </SectionContainer>
        </Link>
    );
};