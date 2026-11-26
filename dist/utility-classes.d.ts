interface Todo {
    title: string;
    description?: string;
    completed?: boolean;
    createdAt: Date;
    assignedTo: string;
}
type PartialTodo = Partial<Todo>;
declare let updatedTodo: PartialTodo;
type RequiredTodo = Required<Todo>;
type ReadonlyTodo = Readonly<Todo>;
type TodoPreview = Pick<Todo, "title" | "completed">;
type TodoWithoutDate = Omit<Todo, "createdAt">;
type PageInfo = {
    title: string;
    url: string;
};
type Pages = "home" | "about" | "contact";
type Merged = Record<Pages, PageInfo>;
declare let page: Merged;
declare function createUser(): {
    id: number;
    name: string;
    email: string;
};
type UserType = ReturnType<typeof createUser>;
//# sourceMappingURL=utility-classes.d.ts.map