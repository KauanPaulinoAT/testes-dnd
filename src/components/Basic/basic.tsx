import React, { useEffect, useRef, useState } from 'react';
import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine';
import {
  draggable,
  dropTargetForElements,
  monitorForElements,
} from '@atlaskit/pragmatic-drag-and-drop/element/adapter';

// --- Tipo de dado para nossos itens ---
interface Item {
  id: string;
  label: string;
}

// --- Dados iniciais da nossa lista ---
const initialItems: Item[] = [
  { id: 'task-1', label: 'Item A' },
  { id: 'task-2', label: 'Item B' },
  { id: 'task-3', label: 'Item C' },
  { id: 'task-4', label: 'Item D' },
];

// --- O componente do item individual (arrastável e alvo) ---
function DraggableItem({ item }: { item: Item }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // `combine` junta as duas funcionalidades no mesmo elemento
    return combine(
      // 1. Torna o elemento arrastável
      draggable({
        element: el,
        getInitialData: () => ({ itemId: item.id }), // Anexa o ID do item aos dados do arraste
        onDragStart: () => setIsDragging(true),      // Feedback visual: começa a arrastar
        onDrop: () => setIsDragging(false),          // Feedback visual: termina o arraste
      }),
      // 2. Torna o elemento um alvo de soltura
      dropTargetForElements({
        element: el,
        getData: () => ({ itemId: item.id }), // Anexa o ID do item aos dados do alvo
      })
    );
  }, [item.id]);

  // Estilo simples para feedback visual (fica semitransparente ao arrastar)
  const style = {
    padding: '16px',
    border: '1px solid lightgrey',
    borderRadius: '4px',
    marginBottom: '8px',
    opacity: isDragging ? 0.4 : 1, // Efeito "fantasma"
    transition: 'opacity 0.2s',
  };

  return (
    <div ref={ref} style={style}>
      {item.label}
      {item.id}
    </div>
  );
}

// --- O componente principal que gerencia a lista ---
export function BasicSwapList() {
  const [items, setItems] = useState<Item[]>(initialItems);

  // O "cérebro" que ouve os eventos de drag-and-drop
  useEffect(() => {
    return monitorForElements({
      // A função `onDrop` é chamada quando um item é solto com sucesso
      onDrop({ source, location }) {
        const destination = location.current.dropTargets[0];

        // Se não soltou sobre um alvo válido, não faz nada
        if (!destination) return;

        const sourceId = source.data.itemId;
        const destId = destination.data.itemId;

        // Não faz nada se soltou o item sobre ele mesmo
        if (sourceId === destId) return;

        // --- A LÓGICA DE TROCA (SWAP) ---

        const sourceIndex = items.findIndex(item => item.id === sourceId);
        const destIndex = items.findIndex(item => item.id === destId);

        // Cria uma cópia do array para não modificar o estado diretamente
        const newItems = [...items];

        // Executa a troca de posições usando desestruturação de array
        [newItems[sourceIndex], newItems[destIndex]] = [newItems[destIndex], newItems[sourceIndex]];

        // Atualiza o estado com a nova lista
        setItems(newItems);
      },
    });
  }, [items]); // A dependência `[items]` é importante para que a lógica de swap sempre use a versão mais recente da lista.

  return (
    <div style={{ maxWidth: '300px', margin: '20px auto' }}>
      {items.map(item => (
        <DraggableItem key={item.id} item={item} />
      ))}
    </div>
  );
}