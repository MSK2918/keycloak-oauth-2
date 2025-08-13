import Keycloak from 'keycloak-js'


const keycloak =  new Keycloak({
    url: 'http://localhost:9192',
    realm: 'msk-2918',
    clientId: 'auth-client',
    pkceMethod: 'S256'
});


export default keycloak