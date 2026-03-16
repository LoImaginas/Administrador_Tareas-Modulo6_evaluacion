<template>
  <div>
    <h2>Tareas realizadas</h2>

    <TaskList
      :tasks="completedTasks"
      @toggle-task="toggleCompletedTask"
      @delete-task="deleteCompletedTask"
    />
  </div>
</template>

<script>
import TaskList from '../components/TaskList.vue'

export default {

  components:{
    TaskList
  },

  data(){
    return{
      tasks:[]
    }
  },

  computed:{
    completedTasks(){
      return this.tasks.filter(t => t.done)
    }
  },

  mounted(){
    const savedTasks = localStorage.getItem('tasks')
    this.tasks = savedTasks ? JSON.parse(savedTasks) : []
  },

  methods:{

    saveTasks(){
      localStorage.setItem('tasks', JSON.stringify(this.tasks))
    },

    toggleCompletedTask(indexInFilteredList){

      const completedIndexes = this.tasks
        .map((task,index)=> task.done ? index : null)
        .filter(index => index !== null)

      const realIndex = completedIndexes[indexInFilteredList]

      if(realIndex !== undefined){
        this.tasks[realIndex].done = !this.tasks[realIndex].done
        this.saveTasks()
      }

    },

    deleteCompletedTask(indexInFilteredList){

      const completedIndexes = this.tasks
        .map((task,index)=> task.done ? index : null)
        .filter(index => index !== null)

      const realIndex = completedIndexes[indexInFilteredList]

      if(realIndex !== undefined){
        this.tasks.splice(realIndex,1)
        this.saveTasks()
      }

    }

  }

}
</script>