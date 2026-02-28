// Vocabulary data service - replaces the Android SQLite database
class VocabularyService {
  constructor() {
    this.storage = this.resolveStorage()
    this.initializeData()
  }

  initializeData() {
    if (!this.storage.getItem('firstStart')) {
      this.setupInitialData()
      this.storage.setItem('firstStart', 'true')
    }
  }

  resolveStorage() {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage
    }

    const memoryStore = new Map()

    return {
      getItem: key => (memoryStore.has(key) ? memoryStore.get(key) : null),
      setItem: (key, value) => memoryStore.set(key, value),
      removeItem: key => memoryStore.delete(key)
    }
  }

  setupInitialData() {
    const englishWords = [
      { word: "apple", description: "A juicy, round fruit often found in red, green or yellow", gWord: "Apfel", gDescription: "Ein saftiges, rundes Obst, oft in Rot, Grün oder Gelb gefunden", level: 1, can: 0 },
      { word: "banana", description: "A long, curved fruit with a soft, sweet interior", gWord: "Banane", gDescription: "Eine lange, gekrümmte Frucht mit weichem, süßem Innenleben", level: 1, can: 0 },
      { word: "car", description: "A motorized four-wheeled vehicle used for road transport", gWord: "Auto", gDescription: "Ein motorisiertes vierrädriges Fahrzeug für den Straßenverkehr", level: 1, can: 0 },
      { word: "dog", description: "A loyal human companion and pet, known for its fidelity", gWord: "Hund", gDescription: "Ein treuer menschlicher Begleiter und Haustier, bekannt für seine Treue", level: 1, can: 0 },
      { word: "elephant", description: "A large, gray mammal with a long trunk and big ears", gWord: "Elefant", gDescription: "Ein großes, graues Säugetier mit langem Rüssel und großen Ohren", level: 1, can: 0 },
      { word: "flower", description: "The colorful, blooming part of a plant, often fragrant", gWord: "Blume", gDescription: "Der farbenfrohe, blühende Teil einer Pflanze, oft duftend", level: 2, can: 0 },
      { word: "guitar", description: "A musical string instrument played with fingers or a pick", gWord: "Gitarre", gDescription: "Ein musikalisches Saiteninstrument, das mit Fingern oder einem Plektrum gespielt wird", level: 2, can: 0 },
      { word: "house", description: "A building or structure that serves as living quarters", gWord: "Haus", gDescription: "Ein Gebäude oder eine Struktur, die als Wohnraum dient", level: 2, can: 0 },
      { word: "icecream", description: "A frozen sweet treat available in various flavors", gWord: "Eiscreme", gDescription: "Eine gefrorene süße Leckerei in verschiedenen Geschmacksrichtungen erhältlich", level: 2, can: 0 },
      { word: "jacket", description: "An outer garment worn over a shirt or sweater", gWord: "Jacke", gDescription: "Ein Oberbekleidungsstück, das über einem Hemd oder Pullover getragen wird", level: 2, can: 0 },
      { word: "mountain", description: "A large natural elevation of the earth's surface", gWord: "Berg", gDescription: "Eine große natürliche Erhebung der Erdoberfläche", level: 3, can: 0 },
      { word: "notebook", description: "A small book with blank or ruled pages for writing notes", gWord: "Notizbuch", gDescription: "Ein kleines Buch mit leeren oder linierten Seiten zum Schreiben von Notizen", level: 3, can: 0 },
      { word: "piano", description: "A large keyboard musical instrument", gWord: "Klavier", gDescription: "Ein großes Tasteninstrument", level: 3, can: 0 },
      { word: "umbrella", description: "A device for protection against rain or sun", gWord: "Regenschirm", gDescription: "Ein Gerät zum Schutz vor Regen oder Sonne", level: 3, can: 0 },
      { word: "violin", description: "A bowed string musical instrument with four strings", gWord: "Geige", gDescription: "Ein gestrichenes Saiteninstrument mit vier Saiten", level: 3, can: 0 }
    ]

    const spanishWords = [
      { word: "manzana", description: "Una fruta jugosa y redonda", gWord: "Apfel", gDescription: "Ein saftiges, rundes Obst", level: 1, can: 0 },
      { word: "plátano", description: "Una fruta larga y curva", gWord: "Banane", gDescription: "Eine lange, gekrümmte Frucht", level: 1, can: 0 },
      { word: "coche", description: "Un vehículo motorizado de cuatro ruedas", gWord: "Auto", gDescription: "Ein motorisiertes vierrädriges Fahrzeug", level: 1, can: 0 },
      { word: "perro", description: "Un compañero leal del ser humano", gWord: "Hund", gDescription: "Ein treuer menschlicher Begleiter", level: 1, can: 0 },
      { word: "elefante", description: "Un mamífero grande y gris", gWord: "Elefant", gDescription: "Ein großes, graues Säugetier", level: 1, can: 0 },
      { word: "flor", description: "La parte colorida y floreciente de una planta", gWord: "Blume", gDescription: "Der farbenfrohe, blühende Teil einer Pflanze", level: 2, can: 0 },
      { word: "guitarra", description: "Un instrumento musical de cuerdas", gWord: "Gitarre", gDescription: "Ein musikalisches Saiteninstrument", level: 2, can: 0 },
      { word: "casa", description: "Un edificio que sirve como vivienda", gWord: "Haus", gDescription: "Ein Gebäude, das als Wohnraum dient", level: 2, can: 0 },
      { word: "helado", description: "Un dulce congelado disponible en varios sabores", gWord: "Eiscreme", gDescription: "Eine gefrorene süße Leckerei", level: 2, can: 0 },
      { word: "chaqueta", description: "Una prenda exterior usada sobre una camisa", gWord: "Jacke", gDescription: "Ein Oberbekleidungsstück", level: 2, can: 0 },
      { word: "montaña", description: "Una gran elevación natural de la superficie terrestre", gWord: "Berg", gDescription: "Eine große natürliche Erhebung", level: 3, can: 0 },
      { word: "cuaderno", description: "Un pequeño libro para escribir notas", gWord: "Notizbuch", gDescription: "Ein kleines Buch zum Schreiben von Notizen", level: 3, can: 0 },
      { word: "piano", description: "Un instrumento musical de teclado", gWord: "Klavier", gDescription: "Ein großes Tasteninstrument", level: 3, can: 0 },
      { word: "paraguas", description: "Un dispositivo de protección contra la lluvia", gWord: "Regenschirm", gDescription: "Ein Gerät zum Schutz vor Regen", level: 3, can: 0 },
      { word: "violín", description: "Un instrumento musical de cuerdas frotadas", gWord: "Geige", gDescription: "Ein gestrichenes Saiteninstrument", level: 3, can: 0 }
    ]

    const italianWords = [
      { word: "mela", description: "Un frutto succoso e rotondo", gWord: "Apfel", gDescription: "Ein saftiges, rundes Obst", level: 1, can: 0 },
      { word: "banana", description: "Un frutto lungo e curvo", gWord: "Banane", gDescription: "Eine lange, gekrümmte Frucht", level: 1, can: 0 },
      { word: "macchina", description: "Un veicolo motorizzato a quattro ruote", gWord: "Auto", gDescription: "Ein motorisiertes vierrädriges Fahrzeug", level: 1, can: 0 },
      { word: "cane", description: "Un compagno fedele dell'uomo", gWord: "Hund", gDescription: "Ein treuer menschlicher Begleiter", level: 1, can: 0 },
      { word: "elefante", description: "Un grande mammifero grigio", gWord: "Elefant", gDescription: "Ein großes, graues Säugetier", level: 1, can: 0 },
      { word: "fiore", description: "La parte colorata e fiorita di una pianta", gWord: "Blume", gDescription: "Der farbenfrohe, blühende Teil einer Pflanze", level: 2, can: 0 },
      { word: "chitarra", description: "Uno strumento musicale a corde", gWord: "Gitarre", gDescription: "Ein musikalisches Saiteninstrument", level: 2, can: 0 },
      { word: "casa", description: "Un edificio che funge da abitazione", gWord: "Haus", gDescription: "Ein Gebäude, das als Wohnraum dient", level: 2, can: 0 },
      { word: "gelato", description: "Un dolce congelato disponibile in vari gusti", gWord: "Eiscreme", gDescription: "Eine gefrorene süße Leckerei", level: 2, can: 0 },
      { word: "giacca", description: "Un indumento esterno indossato sopra una camicia", gWord: "Jacke", gDescription: "Ein Oberbekleidungsstück", level: 2, can: 0 },
      { word: "montagna", description: "Una grande elevazione naturale della superficie terrestre", gWord: "Berg", gDescription: "Eine große natürliche Erhebung", level: 3, can: 0 },
      { word: "quaderno", description: "Un piccolo libro per scrivere appunti", gWord: "Notizbuch", gDescription: "Ein kleines Buch zum Schreiben von Notizen", level: 3, can: 0 },
      { word: "pianoforte", description: "Uno strumento musicale a tastiera", gWord: "Klavier", gDescription: "Ein großes Tasteninstrument", level: 3, can: 0 },
      { word: "ombrello", description: "Un dispositivo di protezione dalla pioggia", gWord: "Regenschirm", gDescription: "Ein Gerät zum Schutz vor Regen", level: 3, can: 0 },
      { word: "violino", description: "Uno strumento musicale a corde sfregate", gWord: "Geige", gDescription: "Ein gestrichenes Saiteninstrument", level: 3, can: 0 }
    ]

    this.storage.setItem('Englisch', JSON.stringify(englishWords))
    this.storage.setItem('Spanisch', JSON.stringify(spanishWords))
    this.storage.setItem('Italienisch', JSON.stringify(italianWords))
  }

  getWords(language) {
    const words = this.storage.getItem(language)
    return words ? JSON.parse(words) : []
  }

  saveWords(language, words) {
    this.storage.setItem(language, JSON.stringify(words))
  }

  getWordsForLevel(language, level) {
    const allWords = this.getWords(language)
    return allWords.filter(word => word.level === level && word.can === 0)
  }

  markWordAsKnown(language, wordText) {
    const words = this.getWords(language)
    const wordIndex = words.findIndex(w => w.word === wordText || w.gWord === wordText)
    if (wordIndex !== -1) {
      words[wordIndex].can = 1
      this.saveWords(language, words)
    }
  }

  addNewWord(language, wordData) {
    const words = this.getWords(language)
    words.push(wordData)
    this.saveWords(language, words)
  }

  getAllWordsCount(language) {
    return this.getWords(language).length
  }

  getKnownWordsCount(language) {
    return this.getWords(language).filter(w => w.can === 1).length
  }

  getUnknownWordsCount(language) {
    return this.getWords(language).filter(w => w.can === 0).length
  }

  getWordsByLevelCount(language, level) {
    return this.getWords(language).filter(w => w.level === level).length
  }

  getKnownWordsByLevelCount(language, level) {
    return this.getWords(language).filter(w => w.level === level && w.can === 1).length
  }
}

export default new VocabularyService()
