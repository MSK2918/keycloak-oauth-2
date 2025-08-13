import axios from 'axios'
import keycloak from '../config/keycloak';

const apiAxios=axios.create({
    baseURL: 'http://localhost:8080/api/v1'
});

export const getProducts = async() => {
    console.log(keycloak.token);
    const result = await apiAxios.get('/products', {
        headers: {
            Authorization: `Bearer ${keycloak.token}`
        }
    });
    return result.data;
}