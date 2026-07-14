import { CharacterApi, CharacterMock } from './character.api-model';
import { Lookup } from '#common/models';
import { mockCities } from './character.mock-data';

const BASE_URL = 'https://rickandmortyapi.com/api';

export const getCharacter = async (id: string): Promise<CharacterApi> => {
  const response = await fetch(`${BASE_URL}/character/${id}`);
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  return response.json();
};

export const getCities = async (): Promise<Lookup[]> => {
  return mockCities;
};

export const saveCharacter = async (character: CharacterMock): Promise<boolean> => {
  return true;
};
