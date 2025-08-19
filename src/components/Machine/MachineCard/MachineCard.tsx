import { SectionContainer, SectionHeader } from '../../styled/pages';
import { Box, Typography } from '@mui/material';
import type { IMachine } from '../../../@types/interfaces';
import { useEffect, useRef, useState } from 'react';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import {
    draggable,
    dropTargetForElements,
} from '@atlaskit/pragmatic-drag-and-drop/element/adapter';

interface MachineCardProps {
    machine: IMachine;
}

export const MachineCard = ({ machine }: MachineCardProps) => {
    const ref = useRef<HTMLDivElement | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        return combine(
            draggable({
                element: el,
                getInitialData: () => ({ machineId: machine.id }),
                onDragStart: () => setIsDragging(true),
                onDrop: () => setIsDragging(false),
            }),
            dropTargetForElements({
                element: el,
                getData: () => ({ machineId: machine.id }),
            })
        );
    }, [machine.id]);

    return (
        <SectionContainer ref={ref} sx={{ transition: 'opacity 0.2s', opacity: isDragging ? 0.4 : 1 }}>
            <SectionHeader>
                <Box sx={{ display: 'flex', gap: '8px', width: '300px' }}>
                    <Typography variant="body2" color="text.secondary">
                        {machine.name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {machine.type}
                    </Typography>
                </Box>
            </SectionHeader>
        </SectionContainer>
    );
};