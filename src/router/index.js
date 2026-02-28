import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Language from '../views/Language.vue'
import Menu from '../views/Menu.vue'
import SwitchLanguage from '../views/SwitchLanguage.vue'
import LevelMenu from '../views/LevelMenu.vue'
import Word from '../views/Word.vue'
import Overview from '../views/Overview.vue'
import AddNewWord from '../views/AddNewWord.vue'
import AllWordsDone from '../views/AllWordsDone.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/language',
    name: 'Language',
    component: Language
  },
  {
    path: '/menu',
    name: 'Menu',
    component: Menu
  },
  {
    path: '/switch-language',
    name: 'SwitchLanguage',
    component: SwitchLanguage
  },
  {
    path: '/level-menu',
    name: 'LevelMenu',
    component: LevelMenu
  },
  {
    path: '/word',
    name: 'Word',
    component: Word
  },
  {
    path: '/overview',
    name: 'Overview',
    component: Overview
  },
  {
    path: '/add-word',
    name: 'AddNewWord',
    component: AddNewWord
  },
  {
    path: '/done',
    name: 'AllWordsDone',
    component: AllWordsDone
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
