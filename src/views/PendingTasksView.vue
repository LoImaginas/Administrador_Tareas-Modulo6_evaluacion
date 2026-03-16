<template>
  <div>
    <h2>Tareas pendientes</h2>

    <TaskForm @add-task="addTask" />

    <TaskList
      :tasks="pendingTasks"
      @toggle-task="togglePendingTask"
      @edit-task="editPendingTask"
    />
  </div>
</template>

<script>
import TaskForm from '../components/TaskForm.vue'
import TaskList from '../components/TaskList.vue'

export default {
  components: {
    TaskForm,
    TaskList
  },

  data() {
    return {
      tasks: []
    }
  },

  computed: {
    pendingTasks() {
      return this.tasks.filter(task => !task.done)
    }
  },

  mounted() {
    const savedTasks = localStorage.getItem('tasks')
    this.tasks = savedTasks ? JSON.parse(savedTasks) : []
  },

  methods: {
    saveTasks() {
      localStorage.setItem('tasks', JSON.stringify(this.tasks))
    },

    addTask(taskData) {
      this.tasks.push({
        text: taskData.text,
        date: taskData.date,
        time: taskData.time,
        done: false
      })
      this.saveTasks()
    },

    togglePendingTask(indexInFilteredList) {
      const pendingIndexes = this.tasks
        .map((task, index) => (!task.done ? index : null))
        .filter(index => index !== null)

      const realIndex = pendingIndexes[indexInFilteredList]

      if (realIndex !== undefined) {
        this.tasks[realIndex].done = !this.tasks[realIndex].done
        this.saveTasks()
      }
    },

    editPendingTask(payload) {
      const pendingIndexes = this.tasks
        .map((task, index) => (!task.done ? index : null))
        .filter(index => index !== null)

      const realIndex = pendingIndexes[payload.index]

      if (realIndex !== undefined) {
        this.tasks[realIndex].text = payload.text
        this.saveTasks()
      }
    }
  }
}
</script>