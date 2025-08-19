# Guia Rápidop: Pragmatic Drag and Drop

Resolvi criar este documento pra gente não esquecer como implementar o **drag-and-drop** com a lib da Atlassian.  
A ideia é ser um guia rápido pra quando precisarmos mexer com isso futuramente

---

## Por que escolhi essa lib? (A Filosofia)

A **pragmatic-drag-and-drop (p-d-d)** é uma biblioteca *headless*.  
Ela é só a "lógica"; isso é meio chatinho pq nós que vamos colocar a mão na massa, MAS, em princípio isso é bom porque não teria conflito com com o Material UI.

**Vantagens defendidas pelos criadores:**

- **É rápida**: Usa as APIs nativas do navegador, sem firula.  
- **É leve**: A gente só importa o que vai usar.  
- **É flexível**: Controle total na nossa mão. A gente decide como tudo se parece e se comporta.  

---

## Como a gente organiza a casa (ao menos comoeu entendi): Cérebro 🧠 e Peões ♟️

A arquitetura que funcionou melhor pra mim foi separar bem as responsabilidades:

- **Componente Pai (O Cérebro):**  
  É o container da lista (ex: `MachineList`).  
  Ele é o único que sabe da lista completa de itens e é responsável por alterar o estado.  
  Ele usa um monitor pra ficar "escutando" quando um item é solto e, aí sim, rodar a lógica pra reordenar ou trocar os itens.

- **Componente Filho (O Peão):**  
  É o card que a gente arrasta (ex: `MachineCard`).  
  Ele é "burro" no bom sentido: não sabe nada sobre a lista, só sobre ele mesmo.  
  A única responsabilidade dele é dizer **"Ei, meu ID é X"** e **"Estão me arrastando agora"** (pra gente poder mudar o visual dele).

---

## As 3 Peças-Chave

Basicamente, tudo gira em torno destas três funções:

### 1. `draggable()`

- **Pra que serve?**  
  Pra fazer um elemento ser arrastável. Simples assim.

- **Onde usa?**  
  No **Peão** (`MachineCard`).

```typescript
draggable({
  element: el, // A ref do nosso <div>
  getInitialData: () => ({ machineId: machine.id }), // "A etiqueta" de identificação
});
```

---

### 2. `dropTargetForElements()`

- **Pra que serve?**  
  Pra um elemento poder "receber" outro que foi solto em cima dele.

- **Onde usa?**  
  Também no **Peão** (`MachineCard`), porque ele pode ser arrastado e também receber outro.

```typescript
dropTargetForElements({
  element: el,
  // Informa qual é a identidade DESTE ALVO
  getData: () => ({ machineId: machine.id }),
});
```

---

### 3. `monitorForElements()`

- **Pra que serve?**  
  É o nosso "Big Brother". Ele fica observando a página inteira e, quando um draggable é solto num dropTarget, ele nos avisa.  

- **Onde usa?**  
  No **Cérebro** (`MachineList`).

```ts
useEffect(() => {
  // O monitor é criado uma vez e fica ativo
  return monitorForElements({
    onDrop({ source, location }) {
      // source -> quem foi arrastado
      // location -> onde foi solto
      // AQUI VAI NOSSA LÓGICA DE ATUALIZAR O ESTADO!
    }
  });
}, []);
```

---

## Nossa Receita

Aqui está o padrão que usei (existem outros): **a troca simples**.

**Objetivo:**  
Arrastar o Item A sobre o Item B faz com que eles troquem de lugar.

#### O Peão (`SwapItem.tsx`)

Ele só precisa ter um estado `isDragging` pra gente dar um feedback visual.

```ts
// Peão
export const SwapItem = ({ item }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    return combine(
      draggable({
        element: el,
        getInitialData: () => ({ itemId: item.id }),
        onDragStart: () => setIsDragging(true),
        onDrop: () => setIsDragging(false),
      }),
      dropTargetForElements({
        element: el,
        getData: () => ({ itemId: item.id }),
      })
    );
  }, [item.id]);

  return (
    <div ref={ref} style={{ opacity: isDragging ? 0.4 : 1 }}>
      {/* Conteúdo do Card */}
    </div>
  );
};
```

#### O Cérebro (`SwapList.tsx`)

A lógica no `onDrop` é simplesmente encontrar os dois itens no array e inverter suas posições.

```ts
// Cérebro
export const SwapList = ({ initialItems }) => {
  const [items, setItems] = useState(initialItems);

  useEffect(() => {
    return monitorForElements({
      onDrop({ source, location }) {
        const dest = location.current.dropTargets[0];
        if (!dest) return;

        const sourceId = source.data.itemId;
        const destId = dest.data.itemId;
        if (sourceId === destId) return;

        setItems(currentItems => {
          const sourceIndex = currentItems.findIndex(i => i.id === sourceId);
          const destIndex = currentItems.findIndex(i => i.id === destId);
          
          const newItems = [...currentItems];
          // A mágica do swap em uma linha!
          [newItems[sourceIndex], newItems[destIndex]] = [newItems[destIndex], newItems[sourceIndex]];
          
          return newItems;
        });
      }
    });
  }, []); // Array vazio porque usamos o setter funcional do useState

  return (
    <div>
      {items.map(item => <SwapItem key={item.id} item={item} />)}
    </div>
  );
};
```