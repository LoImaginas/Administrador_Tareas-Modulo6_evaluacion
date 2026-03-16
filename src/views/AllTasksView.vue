<template>
  <div>
    <h2>Todas las tareas</h2>

    <TaskList
      :tasks="tasks"
      @toggle-task="toggleTask"
      @edit-task="editTask"
      @delete-task="deleteTask"
    />
  </div>
</template>

<script>
import TaskList from '../components/TaskList.vue'

export default {

  components: {
    TaskList
  },

  data() {
    return {
      tasks: []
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

    toggleTask(index) {
      this.tasks[index].done = !this.tasks[index].done
      this.saveTasks()
    },

    editTask(payload) {
      this.tasks[payload.index].text = payload.text
      this.saveTasks()
    },

    deleteTask(index) {
      this.tasks.splice(index, 1)
      this.saveTasks()
    }

  }

}
</script>