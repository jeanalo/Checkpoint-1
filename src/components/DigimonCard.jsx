
export const DigimonCard = ({ Nombre, Imagen, DeleteButton, index}) => {



   
  return (
    <div key={index}>
     <p>{index}</p>    
    <p>{Nombre}</p>
    <img src={Imagen} alt="" />
     <button onClick={() => DeleteButton(index)}>Eliminar</button>
    
    </div>
  )
}
