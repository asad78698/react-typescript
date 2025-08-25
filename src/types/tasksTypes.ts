export interface Task {
  id: number | null,
  title: string,
  description: string,
  due_date: string
}

export interface CreateTask {
    title: string,
    description: string,
    due_date: string
  }



