import {hydrateRoot} from 'react-dom/client';import P from './paginas.jsx';import './app.css';import './paginas.css';import './caso.css';
const e=document.getElementById('app'),C=P[e.dataset.p];hydrateRoot(e,<C/>);
