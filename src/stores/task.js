
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '../lib/supabase'

export const useTaskStore = defineStore('task', () => {
  const tasks = ref([])
  const loading = ref(false)
  const error = ref(null)

  async function fetchTasks() {
    loading.value = true
    error.value = null

    try {
      const { data, error: fetchError } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false })

      if (fetchError) throw fetchError
      tasks.value = data
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  async function addTask(title) {
    error.value = null

    try {
      const { data: userData, error: userError } =
        await supabase.auth.getUser()

      if (userError) throw userError
      if (!userData.user) throw new Error('Please log in first.')

      const { error: insertError } = await supabase
        .from('tasks')
        .insert({
          title,
          is_completed: false,
          user_id: userData.user.id
        })

      if (insertError) throw insertError
      await fetchTasks()
    } catch (err) {
      error.value = err.message
      throw err
    }
  }

  async function editTask(id, title) {
    error.value = null

    try {
      const { error: updateError } = await supabase
        .from('tasks')
        .update({ title })
        .eq('id', id)

      if (updateError) throw updateError
      await fetchTasks()
    } catch (err) {
      error.value = err.message
      throw err
    }
  }

  async function toggleTask(task) {
    error.value = null

    try {
      const { error: updateError } = await supabase
        .from('tasks')
        .update({ is_completed: !task.is_completed })
        .eq('id', task.id)

      if (updateError) throw updateError
      await fetchTasks()
    } catch (err) {
      error.value = err.message
      throw err
    }
  }

  async function deleteTask(id) {
    error.value = null

    try {
      const { error: deleteError } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id)

      if (deleteError) throw deleteError
      await fetchTasks()
    } catch (err) {
      error.value = err.message
      throw err
    }
  }

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    addTask,
    editTask,
    toggleTask,
    deleteTask
  }
})
