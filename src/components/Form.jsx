import {useState} from "react";
import {useDispatch} from "react-redux";
import {fetchWeather} from "../features/API/weatherAction.js";


const Form = () => {
const [city, setCity] = useState('')
    const dispatch = useDispatch();

    const handleClickSubmit = e => {
        e.preventDefault();
       dispatch(fetchWeather(city));
        setCity('');
    }
    return (
        <div>
            <form onSubmit={handleClickSubmit}>
                <input type={'text'}
                       value={city}
                onChange={e => setCity(e.target.value)}/>
                <button type={'submit'}>Get Weather</button>
            </form>
        </div>
    );
};

export default Form;