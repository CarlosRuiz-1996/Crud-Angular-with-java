interface Task{
  id?: number | null,
  name: string,
  description: string,
  dateDead: string,
  statusId: number,
  status?: string
}
