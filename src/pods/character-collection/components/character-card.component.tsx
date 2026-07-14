import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActionArea from '@mui/material/CardActionArea';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { CharacterEntityVm } from '../character-collection.vm';
import * as classes from './character-card.styles';

interface Props {
  character: CharacterEntityVm;
  onSelect: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export const CharacterCard: React.FunctionComponent<Props> = (props) => {
  const { character, onSelect, onEdit, onDelete } = props;

  return (
    <Card>
      <CardActionArea onClick={() => onSelect(character.id)}>
        <CardHeader
          avatar={<Avatar aria-label="Character">{character.status[0]}</Avatar>}
          title={character.name}
          subheader={character.species}
        />
        <CardContent>
          <div className={classes.content}>
            <CardMedia
              image={character.image}
              title={character.name}
              style={{ height: 0, paddingTop: '100%' }}
            />
            <Typography variant="subtitle1" gutterBottom>
              {character.status}
            </Typography>
          </div>
        </CardContent>
      </CardActionArea>
      {onEdit && onDelete && (
        <>
          <IconButton onClick={() => onEdit(character.id)}>
            <EditIcon />
          </IconButton>
          <IconButton onClick={() => onDelete(character.id)}>
            <DeleteIcon />
          </IconButton>
        </>
      )}
    </Card>
  );
};
