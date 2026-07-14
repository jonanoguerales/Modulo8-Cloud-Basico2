import {
  CharacterApi,
  CharacterCollectionResponse,
  CharacterEntityMockApi,
} from './character-collection.api-model';
import { mockCharacterCollection } from './character-collection.mock-data';

const BASE_URL = 'https://rickandmortyapi.com/api';

let characterCollectionMock = [...mockCharacterCollection];

export const getCharacterCollection = async (): Promise<CharacterApi[]> => {
  const response = await fetch(`${BASE_URL}/character`);
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  const data: CharacterCollectionResponse = await response.json();
  return data.results;
};

export const deleteCharacter = async (id: string): Promise<boolean> => {
  characterCollectionMock = characterCollectionMock.filter((c) => c.id !== id);
  return true;
};

export type { CharacterEntityMockApi };
