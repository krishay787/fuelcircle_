const API_URL = 'http://localhost:5000/api';

export const fetchFuelScore = async () => {
    const res = await fetch(`${API_URL}/fuelscore`);
    return res.json();
};

export const fetchStreaks = async () => {
    const res = await fetch(`${API_URL}/streaks`);
    return res.json();
};

export const fetchSuggestions = async () => {
    const res = await fetch(`${API_URL}/suggestions`);
    return res.json();
};

export const fetchCircles = async () => {
    const res = await fetch(`${API_URL}/circles`);
    return res.json();
};
