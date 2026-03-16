<template>
  <div>
    <TaskForm @add-task="addTask" />

    <TaskList
      :tasks="tasks"
      @toggle-task="toggleTask"
      @delete-task="deleteTask"
    />
  </div>
</template>

<script>
import TaskForm from '../components/TaskForm.vue'
import TaskList from '../components/TaskList.vue'

export default {
  components: { TaskForm, TaskList },

  data() {
    return {
      tasks: []
    }
  },

  methods: {
    addTask(text) {
      this.tasks.push({
        text,
        done: false
      })
    },

    toggleTask(i) {
      this.tasks[i].done = !this.tasks[i].done
    },

    deleteTask(i) {
      this.tasks.splice(i, 1)
    }
  }
}
</script>