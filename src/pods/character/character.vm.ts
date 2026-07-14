export interface Character {
  id: string;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  originName: string;
  locationName: string;
  image: string;
  episodeCount: number;
  created: string;
}

export const createEmptyCharacter = (): Character => ({
  id: '',
  name: '',
  status: '',
  species: '',
  type: '',
  gender: '',
  originName: '',
  locationName: '',
  image: '',
  episodeCount: 0,
  created: '',
});

export interface CharacterForm {
  id: string;
  name: string;
  description: string;
  rating: number;
  address: string;
  city: string;
}

export const createEmptyCharacterForm = (): CharacterForm => ({
  id: '',
  name: '',
  description: '',
  rating: 3,
  address: '',
  city: '',
});
