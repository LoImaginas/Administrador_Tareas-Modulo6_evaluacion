<template>
  <div class="form-box">
    <h2>Nueva tarea</h2>

    <form @submit.prevent="addTask" class="task-form">
      <input
        v-model="taskText"
        type="text"
        placeholder="Escribe una tarea"
      />

      <input
        v-model="taskDate"
        type="date"
      />

      <input
        v-model="taskTime"
        type="time"
      />

      <button type="submit">Agregar</button>
    </form>
  </div>
</template>

<script>
export default {
  emits: ['add-task'],
  data() {
    return {
      taskText: '',
      taskDate: '',
      taskTime: ''
    }
  },
  methods: {
    addTask() {
      const text = this.taskText.trim()

      if (!text || !this.taskDate || !this.taskTime) return

      this.$emit('add-task', {
        text: text,
        date: this.taskDate,
        time: this.taskTime
      })

      this.taskText = ''
      this.taskDate = ''
      this.taskTime = ''
    }
  }
}
</script>

<style scoped>
.form-box {
  margin-bottom: 20px;
}

.task-form {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

input {
  padding: 10px;
  border-radius: 10px;
  border: 1px solid #d8b4fe;
  min-width: 180px;
}

button {
  background: #c4b5fd;
  color: #3b0764;
  border: none;
  border-radius: 10px;
  padding: 10px 16px;
  cursor: pointer;
  font-weight: 600;
}
</style>