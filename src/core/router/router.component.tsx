import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { switchRoutes } from './routes';
import { CharacterCollectionScene, CharacterScene } from '#scenes';

/**
 * Enrutador principal de la aplicación.
 *
 * Usa HashRouter en lugar de BrowserRouter para que las rutas internas
 * funcionen en GitHub Pages (hosting estático sin rewrites del servidor).
 * Las URLs quedan como: /#/characters/:id
 */
export const RouterComponent: React.FunctionComponent = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path={switchRoutes.root} element={<CharacterCollectionScene />} />
        <Route path={switchRoutes.createCharacter} element={<CharacterScene />} />
        <Route path={switchRoutes.editCharacter} element={<CharacterScene />} />
      </Routes>
    </HashRouter>
  );
};
