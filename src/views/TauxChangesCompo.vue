<template>
  <div class="bureau">
    <header>
      <h1>BUREAU DE CHANGE</h1>
      <p class="sous-titre">EXCHANGE OFFICE</p>
      <p class="badge">Composition API</p>
      <div class="saisie">
        <label>Montant en XPF :</label>
        <input type="number" v-model.number="montantXPF" min="1" />
      </div>
      <p class="maj">Mise à jour : {{ derniereMAJ }}</p>
    </header>

    <p v-if="!devisesCalculees.length" class="loading">Chargement...</p>

    <div class="tableau">
      <div class="colonne">
        <div
          v-for="(devise, index) in devisesCalculees.slice(0, 6)"
          :key="devise.code"
          class="ligne"
          :style="{ animationDelay: index * 0.08 + 's' }"
        >
          <img :src="`https://flagcdn.com/48x36/${devise.codePays}.png`" :alt="devise.code" />
          <div class="infos">
            <span class="nom">{{ devise.nom }}</span>
            <span class="montant">{{ devise.montantConverti }}</span>
          </div>
          <span class="code">{{ devise.code }}</span>
        </div>
      </div>

      <div class="colonne">
        <div
          v-for="(devise, index) in devisesCalculees.slice(6)"
          :key="devise.code"
          class="ligne"
          :style="{ animationDelay: (index + 6) * 0.08 + 's' }"
        >
          <img :src="`https://flagcdn.com/48x36/${devise.codePays}.png`" :alt="devise.code" />
          <div class="infos">
            <span class="nom">{{ devise.nom }}</span>
            <span class="montant">{{ devise.montantConverti }}</span>
          </div>
          <span class="code">{{ devise.code }}</span>
        </div>
      </div>
    </div>

    <router-link to="/">← Voir version Options API</router-link>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'

const montantXPF  = ref(1000)
const devises     = ref([])
const derniereMAJ = ref('')
let intervalId    = null

const liste = [
  { code: 'AUD', nom: 'Dollar australien',    codePays: 'au' },
  { code: 'NZD', nom: 'Dollar néo-zélandais', codePays: 'nz' },
  { code: 'CAD', nom: 'Dollar canadien',       codePays: 'ca' },
  { code: 'USD', nom: 'Dollar américain',      codePays: 'us' },
  { code: 'FJD', nom: 'Dollar fidjien',        codePays: 'fj' },
  { code: 'SGD', nom: 'Dollar de Singapour',   codePays: 'sg' },
  { code: 'THB', nom: 'Baht thaïlandais',      codePays: 'th' },
  { code: 'CHF', nom: 'Franc suisse',          codePays: 'ch' },
  { code: 'EUR', nom: 'Euro',                  codePays: 'eu' },
  { code: 'GBP', nom: 'Livre sterling',        codePays: 'gb' },
  { code: 'JPY', nom: 'Yen japonais',          codePays: 'jp' },
  { code: 'VUV', nom: 'Vatu (Vanuatu)',        codePays: 'vu' },
]

const devisesCalculees = computed(() => {
  return devises.value.map(d => ({
    ...d,
    montantConverti: (montantXPF.value * d.taux).toFixed(2)
  }))
})

async function chargerDevises() {
  const data  = await import('@/data/rates.json')
  const rates = data.conversion_rates
  devises.value     = liste.map(d => ({ ...d, taux: rates[d.code] }))
  derniereMAJ.value = new Date().toLocaleString('fr-FR')
}

onMounted(() => {
  chargerDevises()
  intervalId = setInterval(chargerDevises, 3_600_000)
})

onBeforeUnmount(() => clearInterval(intervalId))
</script>

<style scoped>
* { box-sizing: border-box; }
.bureau {
  min-height: 100vh;
  padding: 2rem;
  font-family: 'Segoe UI', sans-serif;
  background-color: #0a1e3d;
  background-image:
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='%23103a6e' fill-opacity='0.5' d='M0,160L60,170.7C120,181,240,203,360,197.3C480,192,600,160,720,149.3C840,139,960,149,1080,165.3C1200,181,1320,203,1380,213.3L1440,224L1440,320L0,320Z'/%3E%3C/svg%3E"),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='%231b6ca8' fill-opacity='0.4' d='M0,224L60,213.3C120,203,240,181,360,181.3C480,181,600,203,720,213.3C840,224,960,224,1080,208C1200,192,1320,160,1380,144L1440,128L1440,320L0,320Z'/%3E%3C/svg%3E"),
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='%2300b4d8' fill-opacity='0.2' d='M0,288L60,272C120,256,240,224,360,218.7C480,213,600,235,720,245.3C840,256,960,245,1080,229.3C1200,213,1320,192,1380,181.3L1440,171L1440,320L0,320Z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: bottom;
  background-size: cover;
}
header { text-align: center; margin-bottom: 2rem; }
h1 {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  color: #ffffff;
  text-shadow: 0 2px 12px rgba(0,180,216,0.5);
  margin-bottom: 0;
}
.sous-titre {
  font-size: 0.85rem;
  letter-spacing: 0.2em;
  color: rgba(255,255,255,0.6);
  margin-bottom: 0.5rem;
}
.badge {
  display: inline-block;
  background: rgba(0,229,255,0.2);
  border: 1px solid rgba(0,229,255,0.5);
  color: #00e5ff;
  font-size: 0.75rem;
  padding: 0.2rem 0.8rem;
  border-radius: 20px;
  margin-bottom: 1rem;
  letter-spacing: 0.05em;
}
.saisie {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 0.8rem;
}
.saisie label { color: #e0f7ff; font-size: 1rem; font-weight: 500; }
.saisie input {
  padding: 0.6rem 1.2rem;
  font-size: 1.1rem;
  border-radius: 30px;
  border: 2px solid rgba(255,255,255,0.5);
  background: rgba(255,255,255,0.15);
  color: white;
  width: 180px;
  outline: none;
  backdrop-filter: blur(8px);
  transition: border 0.3s;
}
.saisie input:focus { border-color: #00e5ff; }
.maj { font-size: 0.78rem; color: rgba(255,255,255,0.6); }
.loading { text-align: center; color: white; }
.tableau {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  max-width: 900px;
  margin: 0 auto;
}
.colonne {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.ligne {
  background: rgba(255,255,255,0.12);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1.5px solid rgba(0,229,255,0.45);
  border-radius: 12px;
  padding: 0.8rem 1rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  animation: apparition 0.5s ease both;
  transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s;
}
.ligne:hover {
  transform: translateX(6px);
  border-color: rgba(0,229,255,0.9);
  box-shadow: 0 4px 20px rgba(0,180,216,0.3);
}
.ligne img {
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.3);
  flex-shrink: 0;
}
.infos {
  display: flex;
  flex-direction: column;
  flex: 1;
}
.nom { font-size: 0.7rem; color: rgba(255,255,255,0.65); }
.montant { font-size: 1rem; font-weight: 600; color: #ffffff; }
.code {
  font-size: 1.2rem;
  font-weight: 700;
  color: #00e5ff;
  letter-spacing: 0.05em;
  margin-left: auto;
}
@keyframes apparition {
  from { opacity: 0; transform: translateX(-20px); }
  to   { opacity: 1; transform: translateX(0); }
}
a {
  display: block;
  text-align: center;
  margin-top: 2rem;
  color: #00e5ff;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s;
}
a:hover { color: #ffffff; }
@media (max-width: 600px) {
  .tableau { grid-template-columns: 1fr; }
  h1 { font-size: 1.3rem; }
}
</style>