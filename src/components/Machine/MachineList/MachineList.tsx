import { useState, useEffect } from 'react';
import type { IMachine } from "../../../@types/interfaces";
import { MachineCard } from "../MachineCard/MachineCard";
import { Container } from "./styles";
import { monitorForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter';

interface MachineListProps {
    machines: IMachine[];
}

export const MachineList = ({ machines }: MachineListProps) => {
    const [items, setItems] = useState<IMachine[]>([]);

    useEffect(() => {
        setItems(machines);
    }, [machines]);

    useEffect(() => {
        return monitorForElements({
            onDrop({ source, location }) {
                const destination = location.current.dropTargets[0];
                if (!destination) return;

                const sourceId = source.data.machineId as string;
                const destId = destination.data.machineId as string;

                // Não faz nada se soltar no mesmo lugar ou fora de um alvo válido
                if (!sourceId || !destId || sourceId === destId) return;

                // Usamos o setter funcional para garantir que temos o estado mais recente
                setItems(currentItems => {
                    const sourceIndex = currentItems.findIndex(m => m.id === sourceId);
                    const destIndex = currentItems.findIndex(m => m.id === destId);

                    // Se por algum motivo não encontrar os itens, não faz nada
                    if (sourceIndex === -1 || destIndex === -1) {
                        return currentItems;
                    }
                    
                    // --- A LÓGICA DE TROCA (SWAP) ---
                    const newItems = [...currentItems];
                    // Troca os dois elementos de lugar no novo array
                    [newItems[sourceIndex], newItems[destIndex]] = [newItems[destIndex], newItems[sourceIndex]];
                    
                    return newItems;
                });
            }
        });
    }, []);


    return (
        <Container id="machine-list">
            {items?.map((machine) => (
                <MachineCard
                    key={machine.id}
                    machine={machine}
                />
            ))}
        </Container>
    );
};