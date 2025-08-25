import type { CreateTask, Task } from "../types/tasksTypes";
import { apiInstance } from "./api";

export const fetchTasks = async (): Promise<Task[]> => {
  try {
    const response = await apiInstance.get("tasks")
    return response.data.data
  } catch (error) {
    console.error("Error fetching tasks:", error);
    throw error
  }
};

export const addTask = async (newTask: CreateTask): Promise<{ status: string }> => {

  const response = await apiInstance.post("add-task", newTask)
  return response.data.status;
}

export const singleFetchTask = async (id: string): Promise<Task> => {
  const response = await apiInstance.get(`single-task/${id}`)
  return response.data.data;
}

export const updateTaskApi = async (id: string, UpdateTask: CreateTask): Promise<{ status: string }> => {

  const response = await apiInstance.put(`edit-task/${id}`, UpdateTask)
  return response.data.status;
}

export const deleteTaskApi = async (id: number): Promise<{ status: string }> => {
  const response = await apiInstance.delete(`delete-task/${id}`)
  return response.data.status
}
