<template>
  <div class="language-container">
    <div class="card">
      <h1>Sprache auswählen</h1>
      <div class="language-buttons">
        <button
          class="language-button"
          @click="selectLanguage('Englisch')"
        >
          <span class="flag"></span>
          Englisch
        </button>
        <button
          class="language-button"
          @click="selectLanguage('Spanisch')"
        >
          <span class="flag"></span>
          Spanisch
        </button>
        <button
          class="language-button"
          @click="selectLanguage('Italienisch')"
        >
          <span class="flag"></span>
          Italienisch
        </button>
      </div>
      <button
        class="back-button"
        @click="goBack"
      >
        ← Zurück
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LanguageView',
  methods: {
    selectLanguage(language) {
      this.$router.push({
        name: 'Menu',
        params: { language }
      })
    },
    goBack() {
      this.$router.push('/')
    }
  }
}
</script>

<style scoped>
.language-container {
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
  color: #39659f;
}

.language-buttons {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 30px;
}

.language-button {
  background: white;
  border: 2px solid #39659f;
  padding: 20px 30px;
  font-size: 1.3em;
  border-radius: 15px;
  color: #39659f;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
}

.language-button:hover {
  background: linear-gradient(135deg, #39659f 0%, #dd4a9f 100%);
  color: white;
}

.flag {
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
