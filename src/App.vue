<template>
  <div id="app">
    <router-view />
    <header class="app-header">
      <div class="header-content">
        <h1>
          <router-link to="/" class="header-logo" aria-label="Startseite">Vokabeltrainer</router-link>
        </h1>
      </div>
    </header>

    <footer class="app-footer">
      <div class="footer-content">
        <a
          href="https://github.com/TomsaJ/vocabulary-trainer"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Repository auf GitHub"
          style="display:inline-flex;align-items:center;color:inherit;text-decoration:none;"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
            style="margin-right:8px;vertical-align:middle;"
          >
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.01.08-2.11 0 0 .67-.21 2.2.82a7.6 7.6 0 012.01-.27c.68 0 1.36.09 2.01.27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.91.08 2.11.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.19 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
          </svg>
          <span>vocabulary-trainer — @LaRocc and @TomsaJ</span>
        </a>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
#app {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  min-height: 100vh;
  background: linear-gradient(135deg, #dd4a9f 0%, #39659f 100%);
  position: relative;
  padding-bottom: 56px;
}

.app-header {
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  display: flex;
  pointer-events: auto;
  z-index: 1000;
  background: transparent;
  padding: 6px 12px;
}

.header-content {
  color: black;
  font-size: 12px;
  padding: 6px 12px;
  border-radius: 8px;
}

.app-footer {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  pointer-events: auto;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.98);
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
  padding: 6px 12px;
}

.footer-content {
  color: #2c3e50;
  font-size: 12px;
  padding: 6px 12px;
  border-radius: 8px;
}

@media (max-width: 480px) {
  .footer-content {
    font-size: 11px;
    padding: 5px 10px;
  }
}

.header-content {
  color: black;
  font-size: 12px;
  padding: 6px 12px;
  border-radius: 8px;
}

.header-logo {
  display: inline-flex;
  align-items: center;
  padding: 8px 18px;
  border-radius: 999px;
  color: black;
  text-decoration: none;
  font-weight: 600;
}

.header-logo:hover {
  background: #ffffff;
}
</style>