
import { useState, useEffect } from "react"
import './App.css';
import { DigimonCard } from "./components/DigimonCard";

function App() {

	 const [listDigimons, getlistDigimons] = useState([])
    const [inputName, setInputName] = useState('')
	const [inputEmail, setInputEmail] = useState('')
	const [error, setError] = useState(false)



          useEffect(() => {
      const getData = async () => {
        try {
          await fetch('https://digi-api.com/api/v1/digimon?pageSize=10')
            .then((res) => res.json())
            .then((data) => getlistDigimons(data.content));
        } catch (error) {
          setError(error);
        }
      };

      getData();
    }, []);

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  const addToList =() => {

	getlistDigimons([...listDigimons, {inputName, inputEmail}])
	setInputEmail('')
	setInputName('')

  }

   const DeleteButton = (id) => {
    const digisFiltered = listDigimons.filter((_, index) => index !== id);
    getlistDigimons(digisFiltered);
  };



	return <>

	<h1>Digimons List Builder</h1>
    <ul>   
        {listDigimons.map((digimon, index)=> {
            return (
                <li key={digimon.id}>
                    {digimon.name}
                    <img src={digimon.image} alt="" />
					<DigimonCard
					index={index}
					Nombre ={digimon.inputName}
					Imagen={digimon.inputEmail}
					DeleteButton={DeleteButton}
					/>               
                </li>
            )
        })}
    </ul>

	<h3>Hora de agregar tus propios digimones</h3>
	{inputName.length < 1 && inputEmail.length < 1 && <p>Por favor ingresa un nombre y una URL válida</p>}


    <form onSubmit={handleSubmit}>
		
		<input value={inputName} type="text" placeholder="Agrega el nombre" onChange={(e) => setInputName(e.target.value)}/>
		<input value={inputEmail} type="text" placeholder="Agrega el Url" onChange={(e) => setInputEmail(e.target.value)}/>
		<button onClick={addToList}>Agregar</button>

    </form> 

	
	
	
	</>;
}

export default App;
