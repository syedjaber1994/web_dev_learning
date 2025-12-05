import './style.css'
import typescriptLogo from './typescript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.ts'
import { setupName } from './setName.ts'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://www.typescriptlang.org/" target="_blank">
      <img src="${typescriptLogo}" class="logo vanilla" alt="TypeScript logo" />
    </a>
    <h1>Vite + TypeScript</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <div class="card">
      <input id="nameInput" type="text" placeholder="Enter your name" maxlength="50" />
      <button id="name" type="button"></button>
    </div>
    <p class="read-the-docs">
      Click on the Vite and TypeScript logos to learn more
    </p>
    
  </div>
`

const nameInput = document.querySelector<HTMLInputElement>('#nameInput')!;
const nameButton = document.querySelector<HTMLButtonElement>('#name')!;

// Calling the functions from the ts files
setupCounter(document.querySelector<HTMLButtonElement>('#counter')!) //increment the counter
setupName(nameButton,nameInput); // set the name based on the text input
