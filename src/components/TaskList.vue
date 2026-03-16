<template>
  <div>
    <ul v-if="tasks.length > 0" class="task-list">
      <li v-for="(t, i) in tasks" :key="i" class="task-item">
        <div class="task-content">
          <template v-if="editIndex === i">
            <input
              v-model="editText"
              type="text"
              class="edit-input"
              @keyup.enter="saveEdit(i)"
            />

            <div class="actions">
              <button @click="saveEdit(i)" class="btn save-btn">
                Guardar
              </button>
              <button @click="cancelEdit" class="btn cancel-btn">
                Cancelar
              </button>
            </div>
          </template>

          <template v-else>
            <div>
              <span :class="{ done: t.done }" class="task-text">
                {{ t.text }}
              </span>

              <p class="task-datetime">
                {{ formatDate(t.date) }} — {{ t.time }}
              </p>
            </div>

            <div class="actions">
              <button
                v-if="!t.done"
                @click="$emit('toggle-task', i)"
                class="btn complete-btn"
              >
                Marcar realizada
              </button>

              <template v-else>
                <button
                  @click="$emit('toggle-task', i)"
                  class="btn pending-btn"
                >
                  Volver a pendiente
                </button>

                <button
                  @click="$emit('delete-task', i)"
                  class="btn delete-btn"
                >
                  Eliminar
                </button>
              </template>

              <button
                @click="startEdit(i, t.text)"
                class="btn edit-btn"
              >
                Editar
              </button>
            </div>
          </template>
        </div>
      </li>
    </ul>

    <p v-else>No hay tareas registradas.</p>
  </div>
</template>

<script>
export default {
  props: {
    tasks: {
      type: Array,
      required: true
    }
  },
  emits: ['toggle-task', 'edit-task', 'delete-task'],

  data() {
    return {
      editIndex: null,
      editText: ''
    }
  },

  methods: {
    startEdit(index, text) {
      this.editIndex = index
      this.editText = text
    },

    saveEdit(index) {
      const cleanedText = this.editText.trim()
      if (!cleanedText) return

      this.$emit('edit-task', {
        index,
        text: cleanedText
      })

      this.editIndex = null
      this.editText = ''
    },

    cancelEdit() {
      this.editIndex = null
      this.editText = ''
    },

    formatDate(date) {
      if (!date) return ''
      const [year, month, day] = date.split('-')
      return `${day}-${month}-${year}`
    }
  }
}
</script>

<style scoped>
.task-list {
  list-style: none;
  padding: 0;
  margin-top: 20px;
}

.task-item {
  background: #f5f0ff;
  border: 1px solid #e9d8fd;
  border-radius: 14px;
  padding: 14px 16px;
  margin-bottom: 12px;
}

.task-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.task-text {
  font-size: 16px;
  font-weight: 600;
}

.task-datetime {
  margin: 6px 0 0;
  color: #7c3aed;
  font-size: 14px;
}

.done {
  text-decoration: line-through;
  color: #8b8b9a;
}

.actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.btn {
  border: none;
  border-radius: 10px;
  padding: 8px 12px;
  cursor: pointer;
  font-weight: 600;
}

.complete-btn {
  background: #d8b4fe;
  color: #4c1d95;
}

.pending-btn {
  background: #ede9fe;
  color: #5b21b6;
}

.edit-btn {
  background: #c7d2fe;
  color: #3730a3;
}

.save-btn {
  background: #bbf7d0;
  color: #166534;
}

.cancel-btn {
  background: #f3f4f6;
  color: #374151;
}

.delete-btn {
  background: #fecdd3;
  color: #9f1239;
}

.edit-input {
  width: 100%;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid #d8b4fe;
  font-size: 15px;
}
</style>