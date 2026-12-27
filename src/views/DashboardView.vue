
<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTaskStore } from '../stores/task'
import { useUserStore } from '../stores/user'

const taskStore = useTaskStore()
const userStore = useUserStore()
const router = useRouter()

const newTask = ref('')
const editingId = ref(null)
const editingTitle = ref('')
const message = ref('')

const todoTasks = computed(() =>
  taskStore.tasks.filter(task => !task.is_completed)
)

const completedTasks = computed(() =>
  taskStore.tasks.filter(task => task.is_completed)
)

onMounted(() => {
  taskStore.fetchTasks()
})

async function handleAddTask() {
  if (!newTask.value.trim()) return

  try {
    await taskStore.addTask(newTask.value.trim())
    newTask.value = ''
    message.value = ''
  } catch (err) {
    message.value = err.message
  }
}

function startEditing(task) {
  editingId.value = task.id
  editingTitle.value = task.title
}

async function saveEdit(id) {
  if (!editingTitle.value.trim()) {
    message.value = 'Task title cannot be empty.'
    return
  }

  try {
    await taskStore.editTask(id, editingTitle.value.trim())
    editingId.value = null
    editingTitle.value = ''
    message.value = ''
  } catch (err) {
    message.value = err.message
  }
}

async function handleToggleTask(task) {
  try {
    await taskStore.toggleTask(task)
  } catch (err) {
    message.value = err.message
  }
}

async function handleDeleteTask(id) {
  try {
    await taskStore.deleteTask(id)
  } catch (err) {
    message.value = err.message
  }
}

async function handleLogout() {
  try {
    await userStore.signOut()
    router.push('/')
  } catch (err) {
    message.value = err.message
  }
}
</script>

<template>
  <div class="dashboard">
    <header>
      <h1>My To-Do List</h1>
      <button @click="handleLogout">Log Out</button>
    </header>

    <p>Welcome! Manage your personal tasks here.</p>

    <form @submit.prevent="handleAddTask">
      <input
        v-model="newTask"
        type="text"
        placeholder="What do you need to do?"
        required
      />
      <button type="submit">Add Task</button>
    </form>

    <p v-if="message">{{ message }}</p>
    <p v-if="taskStore.error">{{ taskStore.error }}</p>
    <p v-if="taskStore.loading">Loading tasks...</p>

    <section>
      <h2>To-Do</h2>

      <p v-if="!taskStore.loading && todoTasks.length === 0">
        No pending tasks.
      </p>

      <ul>
        <li v-for="task in todoTasks" :key="task.id">
          <label>
            <input
              type="checkbox"
              :checked="task.is_completed"
              @change="handleToggleTask(task)"
            />
          </label>

          <template v-if="editingId === task.id">
            <input v-model="editingTitle" />
            <button @click="saveEdit(task.id)">Save</button>
            <button @click="editingId = null">Cancel</button>
          </template>

          <template v-else>
            <span>{{ task.title }}</span>
            <button @click="startEditing(task)">Edit</button>
          </template>

          <button @click="handleDeleteTask(task.id)">Delete</button>
        </li>
      </ul>
    </section>

    <section>
      <h2>Completed</h2>

      <p v-if="!taskStore.loading && completedTasks.length === 0">
        No completed tasks yet.
      </p>

      <ul>
        <li v-for="task in completedTasks" :key="task.id">
          <label>
            <input
              type="checkbox"
              :checked="task.is_completed"
              @change="handleToggleTask(task)"
            />
            <span class="completed">{{ task.title }}</span>
          </label>

          <button @click="handleDeleteTask(task.id)">Delete</button>
        </li>
      </ul>
    </section>
  </div>
</template>
