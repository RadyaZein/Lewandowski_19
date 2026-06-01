const BASE_URL = 'https://api.covidtracking.com/v1';

export const fetchStatesData = () => fetch(`${BASE_URL}/states/current.json`).then(r => r.json());
export const fetchUSData = () => fetch(`${BASE_URL}/us/current.json`).then(r => r.json()).then(data => data[0]);
export const fetchStateDetail = (stateId) => fetch(`${BASE_URL}/states/${stateId.toLowerCase()}/current.json`).then(r => r.json());
