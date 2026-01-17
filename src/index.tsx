import React from 'react';
import ReactDOM from 'react-dom/client';
import 'assets/styles/_index.scss';
import 'assets/styles/core/_core.scss';
import 'assets/styles/blocks/_blocks.scss';
import 'assets/styles/layout/_button.scss';
import App from './App';
import {Provider} from "react-redux";
import {store} from "store/store";

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <Provider store={store}>
    <App />
  </Provider>,
);

