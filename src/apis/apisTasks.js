export const getTasksFromApi = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
    if (!res.ok) throw new Error('Network error');
    const data = await res.json();
    return data.map(t => ({ id: t.id, text: t.title, completed: t.completed }));
}