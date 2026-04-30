import axios from 'axios'
const predictUrl = 'api/predict'
const hotelsUrl = 'api/hotels'
const roomsUrl = 'api/rooms'
const average2026Url = 'api/average-2026'

const getHotels = (propertyId) => {
    const request = axios.get(hotelsUrl)
    return request.then(response => response.data)
}

const getRooms = (propertyId) => {
    const request = axios.get(`${roomsUrl}?propertyId=${propertyId}`)
    return request.then(response => response.data)
}

const getAverage2026 = (roomId) => {
    const request = axios.get(`${average2026Url}?roomId=${roomId}`)
    return request.then(response => response.data)
}

const postPrediction = (newObject) => {
    const request = axios.post(predictUrl, newObject)
    return request.then(response => response.data)
}

const create = newObject => {
    const request = axios.post(predictUrl, newObject)
    return request.then(response => response.data)
}

const update = (id, newObject) => {
    const request = axios.put(`${predictUrl}/${id}`, newObject)
    return request.then(response => response.data)
}

const deletePerson = id => {
    console.log("id in persons.js", id)
    const request = axios.delete(`${predictUrl}/${id}`)
    console.log("request.data", request.data);
    
    return request.then(response => response.data)
}


export default { getHotels, getRooms, getAverage2026, create, postPrediction, update, deletePerson }