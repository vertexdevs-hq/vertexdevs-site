import App from './App.jsx';import Palestras from './Palestras.jsx';import Videos from './Videos.jsx';import Caso from './Caso.jsx';import {CASOS} from './casos.js';
export default {index:App,palestras:Palestras,videos:Videos,...Object.fromEntries(Object.keys(CASOS).map(n=>[n,()=><Caso n={n}/>]))};
