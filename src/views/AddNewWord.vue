<template>
  <div class="add-word-container">
    <div class="card">
      <h1>Neue Vokabel hinzufügen</h1>
      
      <form @submit.prevent="addWord" class="word-form">
        <div class="form-group">
          <label>{{ language }} Wort:</label>
          <input 
            v-model="newWord.word" 
            type="text" 
            required 
            placeholder="z.B. hello"
          />
        </div>
        
        <div class="form-group">
          <label>{{ language }} Beschreibung:</label>
          <textarea 
            v-model="newWord.description" 
            rows="3"
            placeholder="Beschreibung des Wortes..."
          ></textarea>
        </div>
        
        <div class="form-group">
          <label>Deutsches Wort:</label>
          <input 
            v-model="newWord.gWord" 
            type="text" 
            required 
            placeholder="z.B. Hallo"
          />
        </div>
        
        <div class="form-group">
          <label>Deutsche Beschreibung:</label>
          <textarea 
            v-model="newWord.gDescription" 
            rows="3"
            placeholder="Beschreibung des Wortes..."
          ></textarea>
        </div>
        
        <div class="form-group">
          <label>Schwierigkeitsgrad:</label>
          <select v-model.number="newWord.level" required>
            <option value="1">Einfach</option>
            <option value="2">Mittel</option>
            <option value="3">Schwer</option>
          </select>
        </div>
        
        <button type="submit" class="submit-button">
          ➕ Vokabel hinzufügen
        </button>
      </form>
      
      <div v-if="successMessage" class="success-message">
        {{ successMessage }}
      </div>
      
      <button @click="goBack" class="back-button">← Zurück zum Menü</button>
    </div>
  </div>
</template>

<script>
import vocabularyService from '../services/vocabularyService'

export default {
  name: 'AddNewWord',
  data() {
    return {
      language: '',
      newWord: {
        word: '',
        description: '',
        gWord: '',
        gDescription: '',
        level: 1,
        can: 0
      },
      successMessage: ''
    }
  },
  mounted() {
    this.language = this.$route.params.language || sessionStorage.getItem('currentLanguage') || 'Englisch'
    sessionStorage.setItem('currentLanguage', this.language)
  },
  methods: {
    addWord() {
      vocabularyService.addNewWord(this.language, { ...this.newWord })
      
      this.successMessage = `"${this.newWord.word}" wurde erfolgreich hinzugefügt!`
      
      // Reset form
      this.newWord = {
        word: '',
        description: '',
        gWord: '',
        gDescription: '',
        level: 1,
        can: 0
      }
      
      setTimeout(() => {
        this.successMessage = ''
      }, 3000)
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
.add-word-container {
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
  margin-bottom: 10px;
  color: #667eea;
}

.subtitle {
  font-size: 1.2em;
  color: #666;
  margin-bottom: 30px;
}

.word-form {
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: bold;
  font-size: 1.1em;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 1em;
  font-family: inherit;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: #667eea;
}

.submit-button {
  width: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 15px 30px;
  font-size: 1.2em;
  border-radius: 15px;
  font-weight: bold;
  margin-bottom: 20px;
}

.submit-button:hover {
  opacity: 0.9;
}

.success-message {
  background: #4caf50;
  color: white;
  padding: 15px;
  border-radius: 10px;
  margin-bottom: 20px;
  text-align: center;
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
