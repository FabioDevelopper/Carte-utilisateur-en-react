import React from 'react'
import  './Header.css'

export function Header({id,photo,nom,prenom,email,numero,description}) {

     return (
    <div className='cardcall'>
       <div className="profil">
          <img src={photo}   alt={description}/>
          <h3>{description}</h3>

       </div> 
       <div className="status">
         <p>Nom: {nom}</p>
         <p>Prénom: {prenom}</p>
         <p>Email: {email}</p>
         <p>Numéro Tél: {numero}</p>
       </div>

    </div>
  )

}
 
