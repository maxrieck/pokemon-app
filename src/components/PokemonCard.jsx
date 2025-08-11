import Card from 'react-bootstrap/Card'
import './PokemonCard.css';

function PokemonCard({ data }) {

    const pokemonType = data.types[0]?.type.name

    const typeColors = {
        fire: '#FFA366',
        water: '#8CB3F7',
        grass: '#A2E57A',
        electric: '#FFE066',
        psychic: '#FF8CB3',
        ice: '#B3F0F0',
        dragon: '#A080F7',
        dark: '#A08C70',
        fairy: '#FFD1DC',
        normal: '#D1D1A8',
        fighting: '#E57368',
        flying: '#C6B8F7',
        poison: '#C080C0',
        ground: '#F2DDA6',
        rock: '#D1C080',
        bug: '#C6D67A',
        ghost: '#A08CC0',
        steel: '#D1D1E0'
    };

    const cardTypeStyle = {
        backgroundColor: typeColors[pokemonType] || '#333'

    };

    return (
        <Card className='pokeCard' style={cardTypeStyle} >
            <div className='card-header'>
                <h4>No. {data.id}</h4>
                <h2>{data.name}</h2>
                <h4 className='cardType rounded-pill' style={cardTypeStyle}>{data.types[0]?.type?.name}</h4>
            </div>
            <Card.Img
                style={{
                    width: "60%",
                    maxWidth: "80%",
                    margin: "0 auto",
                    border: "solid 1px",
                    backgroundColor: "white"
                }}
                src={data.sprites?.other['official-artwork']?.front_default}
            />
            <p>{data.abilities[0].ability.name}</p>
            {/* <Card.Body >
                <Card.Text>
                    
                    <div>{data.moves[0]?.move?.name}</div>
                    <div>{data.abilities[0]?.ability?.name}</div>
                </Card.Text>
            </Card.Body> */}
            <div className='card-footer'>
                {/* <p>{data.stats[0]?.base_stat} HP</p> */}
            </div>
        </Card>
    );
};

export default PokemonCard