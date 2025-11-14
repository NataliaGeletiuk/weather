import {useState} from "react";

const Form = ({getWeather}) => {
const [city, setCity] = useState('')
    const handleClickSubmit = e => {
        e.preventDefault();
        const city = e.currentTarget.city.value.trim();
        getWeather(city);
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