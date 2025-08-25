import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import type { Task, CreateTask } from "../types/tasksTypes"
import { addTask, deleteTaskApi, fetchTasks, singleFetchTask, updateTaskApi } from "../services/taskApi"
import UpdateTask from "../pages/UpdateTask";

export const useTask = () => {
    return useQuery<Task[]>({
        queryKey: ['Tasks'],
        queryFn: fetchTasks
    });
};

export const useAddTask = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (newTask: CreateTask) => addTask(newTask),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] });
        },
    })
}

export const useSingleTask = (id: string) => {
    return useQuery<Task, Error>({
        queryKey: ["singleTask", id],
        queryFn: () => singleFetchTask(id)
    })
}

export const updateFullTask = (id: string) => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (updateTask: CreateTask) => updateTaskApi(id, updateTask),
        onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["tasks"] }); }
    })
}

export const usedeleteTask = () => {
    const queryClient = useQueryClient()
    return useMutation({
        mutationFn: (id:number) => deleteTaskApi(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tasks"] })
        }
    })
}