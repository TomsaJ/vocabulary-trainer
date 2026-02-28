<template>
  <div class="menu-container">
    <div class="card">
      <h1>{{ language }}</h1>
      <div class="menu-buttons">
        <button @click="startLearning" class="menu-button primary">
          Vokabeln lernen
        </button>
        <button @click="showOverview" class="menu-button">
          Übersicht
        </button>
        <button @click="addWord" class="menu-button">
          Neue Vokabel hinzufügen
        </button>
      </div>
      <button @click="goBack" class="back-button">← Zurück</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Menu',
  data() {
    return {
      language: ''
    }
  },
  mounted() {
    this.language = this.$route.params.language || sessionStorage.getItem('currentLanguage') || 'Englisch'
    sessionStorage.setItem('currentLanguage', this.language)
  },
  methods: {
    startLearning() {
      this.$router.push({
        name: 'SwitchLanguage',
        params: { language: this.language }
      })
    },
    showOverview() {
      this.$router.push({
        name: 'Overview',
        params: { language: this.language }
      })
    },
    addWord() {
      this.$router.push({
        name: 'AddNewWord',
        params: { language: this.language }
      })
    },
    goBack() {
      this.$router.push('/language')
    }
  }
}
</script>

<style scoped>
.menu-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
}

.card {
  background: white;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  max-width: 600px;
  width: 100%;
}

h1 {
  font-size: 2.5em;
  margin-bottom: 40px;
  color: #667eea;
}

.menu-buttons {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 30px;
}

.menu-button {
  background: white;
  border: 2px solid #667eea;
  padding: 20px 30px;
  font-size: 1.2em;
  border-radius: 15px;
  color: #667eea;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 15px;
}

.menu-button:hover {
  background: #f0f0ff;
}

.menu-button.primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
}

.menu-button.primary:hover {
  opacity: 0.9;
}

.icon {
  font-size: 1.5em;
}

.back-button {
  background: #f0f0f0;
  border: none;
  padding: 10px 30px;
  font-size: 1em;
  border-radius: 25px;
  color: #666;
}

.back-button:hover {
  background: #e0e0e0;
}
</style>
