<template>
  <div class="overview-container">
    <div class="card">
      <h1>Übersicht - {{ language }}</h1>
      
      <div class="stats-grid">
        <div class="stat-card total">
          <div class="stat-number">{{ totalWords }}</div>
          <div class="stat-label">Gesamt Vokabeln</div>
        </div>
        
        <div class="stat-card known">
          <div class="stat-number">{{ knownWords }}</div>
          <div class="stat-label">Gelernt</div>
        </div>
        
        <div class="stat-card unknown">
          <div class="stat-number">{{ unknownWords }}</div>
          <div class="stat-label">Noch zu lernen</div>
        </div>
      </div>

      <div class="level-stats">
        <h2>Nach Schwierigkeitsgrad</h2>
        <div class="level-item">
          <span class="level-name">Einfach:</span>
          <span class="level-count">{{ knownLevel1 }} / {{ totalLevel1 }}</span>
        </div>
        <div class="level-item">
          <span class="level-name">Mittel:</span>
          <span class="level-count">{{ knownLevel2 }} / {{ totalLevel2 }}</span>
        </div>
        <div class="level-item">
          <span class="level-name">Schwer:</span>
          <span class="level-count">{{ knownLevel3 }} / {{ totalLevel3 }}</span>
        </div>
      </div>

      <button @click="goBack" class="back-button">← Zurück zum Menü</button>
    </div>
  </div>
</template>

<script>
import vocabularyService from '../services/vocabularyService'

export default {
  name: 'Overview',
  data() {
    return {
      language: '',
      totalWords: 0,
      knownWords: 0,
      unknownWords: 0,
      totalLevel1: 0,
      knownLevel1: 0,
      totalLevel2: 0,
      knownLevel2: 0,
      totalLevel3: 0,
      knownLevel3: 0
    }
  },
  mounted() {
    this.language = this.$route.params.language || sessionStorage.getItem('currentLanguage') || 'Englisch'
    sessionStorage.setItem('currentLanguage', this.language)
    this.loadStats()
  },
  methods: {
    loadStats() {
      this.totalWords = vocabularyService.getAllWordsCount(this.language)
      this.knownWords = vocabularyService.getKnownWordsCount(this.language)
      this.unknownWords = vocabularyService.getUnknownWordsCount(this.language)
      
      this.totalLevel1 = vocabularyService.getWordsByLevelCount(this.language, 1)
      this.knownLevel1 = vocabularyService.getKnownWordsByLevelCount(this.language, 1)
      
      this.totalLevel2 = vocabularyService.getWordsByLevelCount(this.language, 2)
      this.knownLevel2 = vocabularyService.getKnownWordsByLevelCount(this.language, 2)
      
      this.totalLevel3 = vocabularyService.getWordsByLevelCount(this.language, 3)
      this.knownLevel3 = vocabularyService.getKnownWordsByLevelCount(this.language, 3)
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
.overview-container {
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
  max-width: 700px;
  width: 100%;
}

h1 {
  font-size: 2.5em;
  margin-bottom: 40px;
  color: #667eea;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.stat-card {
  padding: 30px 20px;
  border-radius: 15px;
  text-align: center;
}

.stat-card.total {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.stat-card.known {
  background: linear-gradient(135deg, #4caf50 0%, #45a049 100%);
  color: white;
}

.stat-card.unknown {
  background: linear-gradient(135deg, #ff9800 0%, #e68900 100%);
  color: white;
}

.stat-number {
  font-size: 3em;
  font-weight: bold;
  margin-bottom: 10px;
}

.stat-label {
  font-size: 1em;
  opacity: 0.9;
}

.level-stats {
  background: #f8f9fa;
  padding: 30px;
  border-radius: 15px;
  margin-bottom: 30px;
}

.level-stats h2 {
  color: #667eea;
  margin-bottom: 20px;
  font-size: 1.5em;
}

.level-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
  border-bottom: 1px solid #e0e0e0;
  font-size: 1.2em;
}

.level-item:last-child {
  border-bottom: none;
}

.level-name {
  font-weight: bold;
  color: #333;
}

.level-count {
  color: #667eea;
  font-weight: bold;
}

.back-button {
  background: #f0f0f0;
  border: none;
  padding: 10px 30px;
  font-size: 1em;
  border-radius: 25px;
  color: #666;
  width: 100%;
}

.back-button:hover {
  background: #e0e0e0;
}
</style>
