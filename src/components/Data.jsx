import React, {useState} from 'react';
import Form from "./Form.jsx";
import Weather from "./Weather.jsx";
import {api_key, base_url} from "../utils/constans.js";

const Data = () => {

    return (
        <div>
            <Form/>
            <Weather/>
        </div>
    );
};

export default Data;