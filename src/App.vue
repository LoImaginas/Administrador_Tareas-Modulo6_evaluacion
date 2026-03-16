<template>
  <div id="app">
    <div class="app-container">
      <header class="header">
        <div class="brand">
          <img src="./assets/logo.jpg" class="logo" alt="logo" />
          <div>
            <h1>Administrador de Tareas</h1>
            <p class="subtitle">Organiza tus pendientes</p>
          </div>
        </div>

<nav class="nav">

  <router-link to="/" class="nav-btn">
    Inicio
  </router-link>

  <router-link to="/pendientes" class="nav-btn">
    Tareas pendientes
  </router-link>

  <router-link to="/realizadas" class="nav-btn">
    Tareas realizadas
  </router-link>

  <router-link to="/todas" class="nav-btn">
    Todas las tareas
  </router-link>

</nav>
      </header>

      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  background: linear-gradient(135deg, #f5f3ff, #ede9fe);
  display: flex;
  justify-content: center;
}

#app {
  width: 100%;
  display: flex;
  justify-content: center;
}

.app-container {
  width: 900px;
  max-width: 95%;
}

.header {
  background: #ffffff;
  border-radius: 18px;
  padding: 20px 30px;
  margin-top: 30px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 15px;
}

.logo {
  width: 60px;
  height: 60px;
  border-radius: 15px;
  object-fit: cover;
}

h1 {
  margin: 0;
  color: #7c3aed;
}

.subtitle {
  margin: 3px 0 0;
  font-size: 14px;
  color: #6b7280;
}

.nav {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.nav-btn {
  text-decoration: none;
  background: #ede9fe;
  color: #6d28d9;
  padding: 10px 18px;
  border-radius: 25px;
  font-weight: 600;
  transition: 0.2s;
}

.nav-btn:hover {
  background: #ddd6fe;
}

.nav-btn.router-link-exact-active {
  background: #8b5cf6;
  color: white;
}

.content {
  margin-top: 25px;
  background: white;
  border-radius: 18px;
  padding: 30px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
}
</style>