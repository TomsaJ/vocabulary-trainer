<template>
  <div class="level-menu-container">
    <div class="card">
      <h1>Schwierigkeitsgrad</h1>
      <div class="level-buttons">
        <button @click="selectLevel(1)" class="level-button easy">
          Einfach
        </button>
        <button @click="selectLevel(2)" class="level-button medium">
          Mittel
        </button>
        <button @click="selectLevel(3)" class="level-button hard">
          Schwer
        </button>
      </div>
      <button @click="goBack" class="back-button">← Zurück</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LevelMenu',
  data() {
    return {
      language: '',
      direction: ''
    }
  },
  mounted() {
    this.language = this.$route.params.language || sessionStorage.getItem('currentLanguage') || 'Englisch'
    this.direction = this.$route.params.direction || sessionStorage.getItem('direction') || 'ld'
    sessionStorage.setItem('currentLanguage', this.language)
    sessionStorage.setItem('direction', this.direction)
  },
  methods: {
    selectLevel(level) {
      sessionStorage.setItem('level', level)
      this.$router.push({
        name: 'Word',
        params: {
          language: this.language,
          direction: this.direction,
          level: level
        }
      })
    },
    goBack() {
      this.$router.push({
        name: 'SwitchLanguage',
        params: { language: this.language }
      })
    }
  }
}
</script>

<style scoped>
.level-menu-container {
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

.level-buttons {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 30px;
}

.level-button {
  background: white;
  border: 2px solid #667eea;
  padding: 20px 30px;
  font-size: 1.3em;
  border-radius: 15px;
  color: #667eea;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
}

.level-button:hover {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.level-button.easy {
  border-color: #4caf50;
  color: #4caf50;
}

.level-button.easy:hover {
  background: #4caf50;
  color: white;
}

.level-button.medium {
  border-color: #ff9800;
  color: #ff9800;
}

.level-button.medium:hover {
  background: #ff9800;
  color: white;
}

.level-button.hard {
  border-color: #f44336;
  color: #f44336;
}

.level-button.hard:hover {
  background: #f44336;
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
