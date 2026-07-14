import React from 'react';
import { Formik, Form } from 'formik';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
  TextFieldComponent,
  SelectComponent,
  RatingComponent,
} from '#common/components';
import { Lookup } from '#common/models';
import { formValidation } from './character.validations';
import { Character, CharacterForm } from './character.vm';
import * as classes from './character.styles';

interface DetailProps {
  character: Character;
  onBack: () => void;
}

export const CharacterDetailComponent: React.FunctionComponent<DetailProps> = (
  props
) => {
  const { character, onBack } = props;

  if (!character.id) {
    return null;
  }

  return (
    <div className={classes.detailRoot}>
      <button type="button" className={classes.backButton} onClick={onBack}>
        <ArrowBackIcon fontSize="small" />
        Volver
      </button>

      <div className={classes.detailLayout}>
        <div className={classes.imageColumn}>
          <img
            src={character.image}
            alt={character.name}
            className={classes.image}
          />
        </div>

        <div className={classes.dataColumn}>
          <Typography variant="h4" component="h1" gutterBottom>
            {character.name}
          </Typography>

          <div className={classes.dataRow}>
            <span className={classes.dataLabel}>Status:</span>
            <span>{character.status}</span>
          </div>
          <div className={classes.dataRow}>
            <span className={classes.dataLabel}>Species:</span>
            <span>{character.species}</span>
          </div>
          <div className={classes.dataRow}>
            <span className={classes.dataLabel}>Type:</span>
            <span>{character.type || 'N/A'}</span>
          </div>
          <div className={classes.dataRow}>
            <span className={classes.dataLabel}>Gender:</span>
            <span>{character.gender}</span>
          </div>
          <div className={classes.dataRow}>
            <span className={classes.dataLabel}>Origin:</span>
            <span>{character.originName}</span>
          </div>
          <div className={classes.dataRow}>
            <span className={classes.dataLabel}>Location:</span>
            <span>{character.locationName}</span>
          </div>
          <div className={classes.dataRow}>
            <span className={classes.dataLabel}>Episodes:</span>
            <span>{character.episodeCount}</span>
          </div>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Created: {new Date(character.created).toLocaleDateString()}
          </Typography>
        </div>
      </div>
    </div>
  );
};

interface FormProps {
  character: CharacterForm;
  cities: Lookup[];
  onSave: (character: CharacterForm) => void;
}

export const CharacterFormComponent: React.FunctionComponent<FormProps> = (
  props
) => {
  const { character, cities, onSave } = props;

  return (
    <Formik
      onSubmit={onSave}
      initialValues={character}
      enableReinitialize={true}
      validate={formValidation.validateForm}
    >
      {() => (
        <Form className={classes.root}>
          <TextFieldComponent name="name" label="Name" />
          <TextFieldComponent name="address" label="Address" />
          <RatingComponent name="rating" max={5} />
          <SelectComponent name="city" label="City" items={cities} />
          <TextFieldComponent
            name="description"
            label="Description"
            multiline={true}
            rows={3}
          />
          <Button type="submit" variant="contained" color="primary">
            Save
          </Button>
        </Form>
      )}
    </Formik>
  );
};
