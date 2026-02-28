<template>
  <div class="done-container">
    <div class="card">
      <div class="success-icon"></div>
      <h1>{{ title }}</h1>
      <p class="message">{{ messageText }}</p>
      
      <div class="button-group">
        <button @click="goToMenu" class="primary-button">
          Zurück zum Menü
        </button>
        <button @click="goToLanguage" class="secondary-button">
          Andere Sprache wählen
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AllWordsDone',
  data() {
    return {
      language: '',
      message: '',
      title: '',
      messageText: ''
    }
  },
  mounted() {
    this.language = this.$route.params.language || sessionStorage.getItem('currentLanguage') || 'Englisch'
    this.message = this.$route.params.message || 'done'
    
    sessionStorage.setItem('currentLanguage', this.language)
    
    this.setMessage()
  },
  methods: {
    setMessage() {
      if (this.message === 'level') {
        this.title = 'Level abgeschlossen!'
        this.messageText = `Du hast alle Vokabeln in diesem Level für ${this.language} abgeschlossen. Wähle ein anderes Level oder eine andere Sprache.`
      } else if (this.message === 'done') {
        this.title = 'Gut gemacht!'
        this.messageText = `Du hast alle heutigen Vokabeln für ${this.language} durchgearbeitet!`
      } else {
        this.title = 'Fertig!'
        this.messageText = 'Du hast alle Vokabeln durchgearbeitet!'
      }
    },
    goToMenu() {
      this.$router.push({
        name: 'Menu',
        params: { language: this.language }
      })
    },
    goToLanguage() {
      this.$router.push('/language')
    }
  }
}
</script>

<style scoped>
.done-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
}

.card {
  background: white;
  border-radius: 20px;
  padding: 60px 40px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  max-width: 600px;
  width: 100%;
  text-align: center;
}

.success-icon {
  font-size: 5em;
  margin-bottom: 20px;
}

h1 {
  font-size: 2.5em;
  margin-bottom: 20px;
  color: #667eea;
}

.message {
  font-size: 1.2em;
  color: #666;
  margin-bottom: 40px;
  line-height: 1.6;
}

.button-group {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.primary-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 15px 30px;
  font-size: 1.2em;
  border-radius: 15px;
  font-weight: bold;
}

.primary-button:hover {
  opacity: 0.9;
}

.secondary-button {
  background: #f0f0f0;
  border: none;
  padding: 15px 30px;
  font-size: 1.2em;
  border-radius: 15px;
  color: #666;
  font-weight: bold;
}

.secondary-button:hover {
  background: #e0e0e0;
}
</style>
