import { useState } from 'react';
import axios from 'axios';
import PokemonCard from './PokemonCard';
import Button from 'react-bootstrap/Button';
import Navigation from './Navbar';


function HomePage() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null)
    const [pokemon, setPokemon] = useState("")

    const fetchPokemon = async (poke) => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${poke}`);
            setData(response.data);
        } catch {
            setError("Failed to load Pokemon");
            setData(null);
        }
        setLoading(false);
    };

    const handlePokemon = event => {
        setPokemon(event.target.value)
    }

    const handleSubmit = event => {
        event.preventDefault();
        if (pokemon.trim() !== "") {
            fetchPokemon(pokemon);
        }
    }

    const handleNextPokemon = () => {
        if (data) {
            const nextId = data.id + 1;
            // setPokemon(nextId.toString());
            fetchPokemon(nextId);
        }
    }

    const handlePreviousPokemon = () => {
        if (data) {
            const previousId = data.id - 1;
            // setPokemon(previousId.toString());
            fetchPokemon(previousId);
        }
    }

    const resetPage = () => {
        setData(null);
        setError(null);
        setLoading(false);
        setPokemon("");
    }

    return (
        <>
            <Navigation handleReset={resetPage}/>

            <form onSubmit={handleSubmit} className='pokeForm m-2' >

                <input 
                    className='m-2' 
                    type="text" 
                    value={pokemon} 
                    onChange={handlePokemon} 
                    placeholder='Enter Pokemon name or number between 1 and 1025' 
                />

                <Button variant="danger" type="submit">Search</Button>
                
            </form>

            {loading && <p className="loading">Loading...</p>}

            {data && (
                <>
                    <PokemonCard data={data} />

                    <div className="previousBtn"> 
                    <Button 
                        variant="danger" 
                        className="m-2" 
                        onClick={handlePreviousPokemon} 
                        disabled={!data||data.id===1}
                    >Previous Pokemon</Button>
                    </div>

                    <div className='nextBtn'>
                    <Button 
                        variant="danger" 
                        className="m-2"
                        onClick={handleNextPokemon} 
                        disabled={!data||data.id===1025}
                    >Next Pokemon</Button>
                    </div>
                </>
            )}
            
            {error && 
            <div className='error-message'>
                <p>Please enter the correct spelling or number</p>

            </div>}
            
            
        </>
    );
}

export default HomePage;
