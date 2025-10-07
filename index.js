import { stringGiver, DupaChuj } from './module.js';
import { renderToStaticMarkup } from 'react-dom/server';

const html = renderToStaticMarkup(DupaChuj);

document.body.innerHTML = html;
