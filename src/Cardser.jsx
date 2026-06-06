import React from 'react'
import { Header } from './components/Header/Header'
import './Cardser.css'
// import {Footer} from './components/footer/Footer'

function Cardser() {
 const  User=[{
    id:0, nom:'KPOGO',prenom:"Cocou Fabrice",photo:"/president.jpg",description:"je suis le president", email:"fabrigaskpogo1427@gmail.com", numero:9366158
  },{
    id:0, nom:'DOUMASSI',prenom:"Gedeon",photo:"/president.jpg",description:"je suis le vice president", email:"fafadji@gmail.com", numero:99369062
  },{
    id:0, nom:'GBEVE',prenom:"Afi Thèrese",photo:"/president.jpg",description:"je suis la secretaire", email:"therese7@gmail.com", numero:98134455
  }]
  
  return (
  <>
    <h1 className=" bg-red-500">Tableau de bord</h1>
    <div className='wrop'>
      
      {User.map((users) =>(
      <Header key={users.id} nom={users.nom} photo={users.photo} prenom={users.prenom} description={users.description} email={users.email} numero={users.numero}/>))}

    </div>
  </>
  )
}

export default Cardser