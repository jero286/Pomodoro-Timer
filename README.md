# 🍅 Pomodoro App

Aplicación de temporizador Pomodoro clásica construida con **React + TypeScript**, enfocada en simplicidad, claridad de código y una UI limpia.

---

## 🚀 Características

- ⏱ Timer Pomodoro (25 min por defecto)
- ☕ Descanso corto
- 🛌 Descanso largo
- ▶️ Controles de inicio / pausa
- 🔄 Reset del temporizador
- 🔊 Soporte para sonidos usando `use-sound`
- 🎯 Manejo de estado con hooks personalizados

---

## 🛠️ Tecnologías

- ⚛️ React 19
- 🟦 TypeScript
- ⚡ Vite
- 🎧 use-sound
- 🧹 ESLint

---

## 📦 Instalación

Clona el repositorio e instala las dependencias:

```bash
git clone <tu-repo>
cd pomodoro-app
npm install
```

---

## 🧪 Scripts disponibles

```bash
npm run dev       # entorno de desarrollo
npm run build     # build de producción
npm run preview   # preview del build
npm run lint      # análisis de código
```

---

## 🧠 Estructura general

- `hooks/` → lógica del timer (`useTimer`)
- `components/` → UI (controles, selector de modo, etc.)
- `types/` → definiciones de tipos (Mode, TimerState, etc.)

---

## ⏳ Modos del temporizador

- **Pomodoro** → 25 minutos
- **Descanso corto** → 5 minutos
- **Descanso largo** → 15 minutos

_(valores configurables desde la lógica del timer)_

---

## 🎯 Objetivo del proyecto

Este proyecto está orientado a:

- practicar manejo de estado en React
- trabajar con hooks personalizados
- aplicar buenas prácticas con TypeScript
- construir una UI simple pero cuidada

---

## 📄 Licencia

Este proyecto es de uso libre para aprendizaje y práctica.
Pero si lo usas avisame.
Email: Cruzgarciajeronimo1420@gmail.com