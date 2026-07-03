import { useState, useEffect, useCallback } from 'react';
import { Task, Priority, PRIORITY_ORDER } from '../types';
import { supabase } from '../lib/supabase';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = useCallback(async () => {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error al cargar tareas:', error.message);
      return;
    }
    setTasks(data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = useCallback(async (name: string, description: string, priority: Priority) => {
    const { data, error } = await supabase
      .from('tasks')
      .insert({ name, description, priority })
      .select()
      .single();

    if (error) {
      console.error('Error al crear tarea:', error.message);
      return;
    }
    setTasks((prev) => [data, ...prev]);
  }, []);

  const completeTask = useCallback(async (id: string) => {
    const { error } = await supabase
      .from('tasks')
      .update({ completed: true })
      .eq('id', id);

    if (error) {
      console.error('Error al completar tarea:', error.message);
      return;
    }
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: true } : t)));
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error al eliminar tarea:', error.message);
      return;
    }
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pendingTasks = tasks
    .filter((t) => !t.completed)
    .sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);

  const completedTasks = tasks.filter((t) => t.completed);

  return { pendingTasks, completedTasks, addTask, completeTask, deleteTask, loading };
}
