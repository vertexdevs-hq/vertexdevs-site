import {renderToString} from 'react-dom/server';import P from './paginas.jsx';export default n=>{const C=P[n];return renderToString(<C/>)};
