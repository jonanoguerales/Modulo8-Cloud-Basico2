import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { linkRoutes } from '#core/router';
import * as api from './api';
import { createEmptyCharacter, Character } from './character.vm';
import { mapCharacterFromApiToVm } from './character.mappers';
import { CharacterDetailComponent } from './character.component';

export const CharacterContainer: React.FunctionComponent = () => {
  const [character, setCharacter] = React.useState<Character>(
    createEmptyCharacter()
  );
  const [error, setError] = React.useState<string | null>(null);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  React.useEffect(() => {
    if (id) {
      api
        .getCharacter(id)
        .then((apiCharacter) =>
          setCharacter(mapCharacterFromApiToVm(apiCharacter))
        )
        .catch(() => setError('Character not found'));
    }
  }, [id]);

  const handleBack = () => {
    navigate(linkRoutes.root);
  };

  if (error) {
    return <p>{error}</p>;
  }

  return <CharacterDetailComponent character={character} onBack={handleBack} />;
};
