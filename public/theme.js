
const root=document.documentElement
root.lang=localStorage.language==='en'?'en':'ja'
root.dataset.theme=localStorage.theme || (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')
