import * as apiModel from './api/character.api-model';
import * as viewModel from './character.vm';

export const mapCharacterFromApiToVm = (
  character: apiModel.CharacterApi
): viewModel.Character => ({
  id: String(character.id),
  name: character.name,
  status: character.status,
  species: character.species,
  type: character.type,
  gender: character.gender,
  originName: character.origin.name,
  locationName: character.location.name,
  image: character.image,
  episodeCount: character.episode.length,
  created: character.created,
});

export const mapCharacterFormFromApiToVm = (
  character: apiModel.CharacterMock
): viewModel.CharacterForm => ({
  id: character.id,
  name: character.name,
  description: character.shortDescription,
  rating: character.characterRating,
  address: character.address1,
  city: character.city,
});

export const mapCharacterFormFromVmToApi = (
  character: viewModel.CharacterForm
): apiModel.CharacterMock =>
  (({
    ...character,
    id: character.id,
    name: character.name,
    shortDescription: character.description,
    characterRating: character.rating,
    address1: character.address,
    city: character.city,
  } as unknown) as apiModel.CharacterMock);
