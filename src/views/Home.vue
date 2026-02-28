<template>
  <div class="home-container">
    <div class="card">
      <h1>Vokabeltrainer</h1>
      <p class="subtitle">
        Lerne Vokabeln effektiv und spielerisch
      </p>
      <button
        class="start-button"
        @click="start"
      >
        Start
      </button>
    </div>
  </div>
</template>

      <script>
      import vocabularyService from '../services/vocabularyService'

      export default {
        name: 'HomeView',
        mounted() {
          // Initialize data on first app start
          vocabularyService.initializeData()
        },
        methods: {
          start() {
            this.$router.push('/language')
          }
        }
      }
      </script>

      <style>
      html, body, #app {
        margin: 0;
        height: 100%;
        box-sizing: border-box;
      }
      </style>

      <style scoped>
      .home-container {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        box-sizing: border-box;
        padding: 20px;
      }

      .card {
        background: white;
        border-radius: 20px;
        padding: 60px 40px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
        max-width: 500px;
        width: 100%;
        margin: 20px;
      }

      h1 {
        font-size: 3em;
        margin-bottom: 20px;
        color: #39659f;
      }

      .subtitle {
        font-size: 1.2em;
        color: #666;
        margin-bottom: 40px;
      }

      .start-button {
        background: white;
        color: black;
        border: black 2px solid;
        padding: 15px 50px;
        font-size: 1.2em;
        border-radius: 50px;
        font-weight: bold;
        cursor: pointer;
      }

      .start-button:hover {
        background: linear-gradient(135deg, #39659f 0%, #dd4a9f 100%);
        color: white;
        border: transparent 2px solid;
        padding: 15px 50px;
        font-size: 1.2em;
        border-radius: 50px;
        font-weight: bold;
        cursor: pointer;
      }
      </style>