import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Card from '@material-ui/core/Card';
import CardActionArea from '@material-ui/core/CardActionArea';
import CardActions from '@material-ui/core/CardActions';
import CardContent from '@material-ui/core/CardContent';
import CardMedia from '@material-ui/core/CardMedia';
import Button from '@material-ui/core/Button';
import Typography from '@material-ui/core/Typography';
import { useHistory } from 'react-router-dom';
import EquipmentImageModal from '../EquipmentImageModal/EquipmentImageModal';
import { useState } from 'react';

const useStyles = makeStyles({
    root: {
        maxWidth: 345,
        margin: 5
    },
});

export default function EquipmentCard({ item }) {
    const classes = useStyles();
    const history = useHistory()


    const [modalVisible, setModalVisible] = useState(false)

    const goToView = () => {
        let id = 2
        history.push(`/view-equipment/${id}`)
    }

    return (
        <>
            <Card className={classes.root}>
                <CardActionArea onClick={() => goToView()}>
                    <CardMedia
                        component="img"
                        alt="Contemplative Reptile"
                        height="140"
                        image="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png"
                        title="Contemplative Reptile"
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="h2">
                            Lizard
                        </Typography>
                        <Typography variant="body2" color="textSecondary" component="p">
                            Lizards are a widespread group of squamate reptiles, with over 6,000 species, ranging
                            across all continents except Antarctica
                        </Typography>
                    </CardContent>
                </CardActionArea>
                <CardActions>
                    <Button
                        onClick={() => setModalVisible(true)}
                        size="small" color="primary">
                        Edit
                    </Button>
                    <Button onClick={() => goToView()}  size="small" color="primary">
                        View
                    </Button>
                </CardActions>
            </Card>
            <EquipmentImageModal
                visible={modalVisible}
                hideModal={() => setModalVisible(false)}
            // item}

            />
        </>
    );
}
