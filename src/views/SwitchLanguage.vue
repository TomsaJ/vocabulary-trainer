<template>
  <div class="switch-language-container">
    <div class="card">
      <h1>Lernrichtung wählen</h1>
      <div class="direction-buttons">
        <button @click="selectDirection('dl')" class="direction-button">
          Deutsch → {{ language }}
        </button>
        <button @click="selectDirection('ld')" class="direction-button">
          {{ language }} → Deutsch
        </button>
      </div>
      <button @click="goBack" class="back-button">← Zurück</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SwitchLanguage',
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
    selectDirection(direction) {
      sessionStorage.setItem('direction', direction)
      this.$router.push({
        name: 'LevelMenu',
        params: { 
          language: this.language,
          direction: direction
        }
      })
    },
    goBack() {
      this.$router.push({
        name: 'Menu',
        params: { language: this.language }
      })
    }
  }
}
</script>

<style scoped>
.switch-language-container {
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

.direction-buttons {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 30px;
}

.direction-button {
  background: white;
  border: 2px solid #667eea;
  padding: 20px 30px;
  font-size: 1.3em;
  border-radius: 15px;
  color: #667eea;
  font-weight: bold;
}

.direction-button:hover {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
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
