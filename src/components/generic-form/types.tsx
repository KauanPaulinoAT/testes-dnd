export interface ProductionFormData {
    orderProduction: string;
    productName: string;
    quantity: number;
    selectedTasks: string[];
}

export interface ProductionInfoProps {
    formData: Pick<ProductionFormData, 'orderProduction' | 'productName' | 'quantity'>;
    onChange: (field: keyof Omit<ProductionFormData, 'selectedTasks'>) => (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface Task {
    id: string;
    name: string;
}

export interface TaskManagerProps {
    show: boolean;
    onToggle: () => void;
    newTaskContent: string;
    onNewTaskContentChange: (value: string) => void;
    onCreateTask: () => void;
    onDeleteTask: (taskId: string) => void;
    isCreating: boolean;
    isDeleting: boolean;
}

export interface TaskSelectionProps {
    selectedTasks: string[];
    onTaskToggle: (taskId: string) => void;
}
