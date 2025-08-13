import toast, { Toaster } from 'react-hot-toast'
import { useAuth } from './config/authcontext'
import { getProducts } from './services/api.service';
import { useEffect, useState } from 'react';


function App() {

  const { isAuthenticated, keycloak } = useAuth();
  const [products, setproducts] = useState([]);
  // console.log(isAuthenticated);
  console.log(keycloak?.token);

  const loadProducts = async () => {
    try {
      const products = await getProducts();
      setproducts(products);
      toast.success("Products loaded");
    } catch (error) {
      console.log(error);
      toast.error("Error loading products");
    }
    // console.log(products);
  }

  useEffect(() => {
    
      loadProducts();
    
  }, [isAuthenticated])
  

  return (
    <>
      <Toaster />
      {isAuthenticated ?
        <div>
          <h1>Welcome to OAuth2 Client</h1>
          <p>You are logged in!</p>
          <strong>Name: {keycloak.tokenParsed.name}</strong> <br />
          <strong>Email: {keycloak.tokenParsed.email}</strong> <br />
          <strong>Username: {keycloak.tokenParsed.preferred_username}</strong> <br /> <br />
          <p>Product List: </p>
          {(products.map((product) => (
            <p key={product.id}>{product.name}</p>

          )))}
            
          <button onClick={() => {
            keycloak.logout();
            toast("Logged out");
          }}>Logout</button>
        </div> :
        <div>
          <h1>Login Required!!</h1>
          <button onClick={() => {
            keycloak.login();
            toast("Logged In");
          }}>Login</button>
        </div>
      }
    </>
  )
}

export default App
