<template>
  <div class="word-container">
    <div class="card">
      <div class="header">
        <h2>{{ language }}</h2>
        <p class="progress">{{ currentIndex + 1 }} von {{ totalWords }}</p>
      </div>
      
      <div class="word-card" @click="toggleTranslation" :class="{ flipped: showTranslation }">
        <div class="word-card-inner">
          <div class="word-card-front">
            <h1>{{ currentWord }}</h1>
            <p class="description">{{ currentDescription }}</p>
            <p class="hint">Tippe zum Anzeigen der Übersetzung</p>
          </div>
          <div class="word-card-back">
            <h1>{{ currentTranslation }}</h1>
            <p class="description">{{ currentTranslationDescription }}</p>
          </div>
        </div>
      </div>

      <div class="button-container">
        <button @click="markAsHard" class="action-button hard-button">
          Kann ich nicht
        </button>
        <button @click="markAsEasy" class="action-button easy-button">
          Kann ich
        </button>
      </div>

      <button @click="goBack" class="back-button">← Zurück</button>
    </div>
  </div>
</template>

<script>
import vocabularyService from '../services/vocabularyService'

export default {
  name: 'Word',
  data() {
    return {
      language: '',
      direction: '',
      level: 1,
      words: [],
      currentIndex: 0,
      showTranslation: false,
      currentWord: '',
      currentDescription: '',
      currentTranslation: '',
      currentTranslationDescription: '',
      totalWords: 0
    }
  },
  mounted() {
    this.language = this.$route.params.language || sessionStorage.getItem('currentLanguage') || 'Englisch'
    this.direction = this.$route.params.direction || sessionStorage.getItem('direction') || 'ld'
    this.level = parseInt(this.$route.params.level || sessionStorage.getItem('level') || '1')
    
    sessionStorage.setItem('currentLanguage', this.language)
    sessionStorage.setItem('direction', this.direction)
    sessionStorage.setItem('level', this.level)
    
    this.loadWords()
  },
  methods: {
    loadWords() {
      this.words = vocabularyService.getWordsForLevel(this.language, this.level)
      
      if (this.words.length === 0) {
        this.$router.push({
          name: 'AllWordsDone',
          params: { 
            language: this.language,
            message: 'level'
          }
        })
        return
      }
      
      this.totalWords = this.words.length
      this.showCurrentWord()
    },
    showCurrentWord() {
      if (this.currentIndex >= this.words.length) {
        this.$router.push({
          name: 'AllWordsDone',
          params: { 
            language: this.language,
            message: 'done'
          }
        })
        return
      }
      
      const word = this.words[this.currentIndex]
      
      if (this.direction === 'dl') {
        // Deutsch → Language
        this.currentWord = word.gWord
        this.currentDescription = word.gDescription
        this.currentTranslation = word.word
        this.currentTranslationDescription = word.description
      } else {
        // Language → Deutsch
        this.currentWord = word.word
        this.currentDescription = word.description
        this.currentTranslation = word.gWord
        this.currentTranslationDescription = word.gDescription
      }
      
      this.showTranslation = false
    },
    toggleTranslation() {
      this.showTranslation = !this.showTranslation
    },
    markAsEasy() {
      const word = this.words[this.currentIndex]
      vocabularyService.markWordAsKnown(this.language, word.word)
      this.nextWord()
    },
    markAsHard() {
      this.nextWord()
    },
    nextWord() {
      this.currentIndex++
      this.showCurrentWord()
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
.word-container {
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

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.header h2 {
  color: #667eea;
  font-size: 1.8em;
  margin: 0;
}

.progress {
  color: #666;
  font-size: 1.2em;
  font-weight: bold;
}

.word-card {
  perspective: 1000px;
  min-height: 300px;
  margin-bottom: 30px;
  cursor: pointer;
}

.word-card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 300px;
  text-align: center;
  transition: transform 0.6s;
  transform-style: preserve-3d;
}

.word-card.flipped .word-card-inner {
  transform: rotateY(180deg);
}

.word-card-front,
.word-card-back {
  position: absolute;
  width: 91.2%;
  height: 70%;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 30px;
  border-radius: 15px;
}

.word-card-front {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.word-card-back {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  transform: rotateY(180deg);
}

.word-card h1 {
  font-size: 2.5em;
  margin-bottom: 20px;
  word-wrap: break-word;
}

.description {
  font-size: 1.1em;
  line-height: 1.6;
  opacity: 0.9;
}

.hint {
  margin-top: 20px;
  font-size: 0.9em;
  opacity: 0.7;
}

.button-container {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.action-button {
  flex: 1;
  padding: 15px 30px;
  font-size: 1.2em;
  border: none;
  border-radius: 15px;
  font-weight: bold;
}

.easy-button {
  background: #4caf50;
  color: white;
}

.easy-button:hover {
  background: #45a049;
}

.hard-button {
  background: #ff9800;
  color: white;
}

.hard-button:hover {
  background: #e68900;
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
