import "./style.css";

const app = document.querySelector<HTMLElement>("#app");

if (app) {
  app.innerHTML = `
    <h1>Pausanias of Cambridge</h1>
    <p class="tagline">Hello, world.</p>
    <p>
      An explorable map of the people, places and events of Cambridge, coming soon.
      Named after Pausanias, the 2nd-century traveller whose <em>Description of Greece</em>
      told the stories behind every place he visited.
    </p>
  `;
}
