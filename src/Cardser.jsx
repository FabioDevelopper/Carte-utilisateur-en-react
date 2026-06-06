import React, { useLayoutEffect } from 'react'
import { Header } from './components/Header/Header'
import './Cardser.css'
import Footer from './components/footer/Footer'
// import {Footer} from './components/footer/Footer'

export function Cardser() {
 const  User=[{
    id:0, nom:'KPOGO',prenom:"Cocou Fabrice",photo:"/president.jpg",description:"je suis le president", email:"fabrigaskpogo1427@gmail.com", numero:9366158
  },{
    id:1, nom:'DOUMASSI',prenom:"Gedeon",photo:"/president.jpg",description:"je suis le vice president", email:"fafadji@gmail.com", numero:99369062
  },{
    id:2, nom:'GBEVE',prenom:"Afi Thèrese",photo:"/president.jpg",description:"je suis la secretaire", email:"therese7@gmail.com", numero:98134455
  }]
  // la variable de foot
  const foot=[{id:0,tel:99369062,localisation:"lomé Amadahomé",email:"fafadji@gmail.com",sujet:"Contact"},{id:1,localisation:"lomé Amadahomé",email:"fafadji@gmail.com",sujet:"Pourquoi nous ?"},{id:2,tel:99369062,localisation:"lomé Amadahomé",email:"fafadji@gmail.com",sujet:"Service"}]
  
  return (
  <> 
    <div className='contenant'>
      <h1 className=" ">Tableau de bord</h1>
      <div className='wrop'>
        
        {User.map((users) =>(
        <Header key={users.id} nom={users.nom} photo={users.photo} prenom={users.prenom} description={users.description} email={users.email} numero={users.numero}/>))}

      </div>
    </div>
    <div className="footer  flex  space-between h-[200px] gap-50 px-10" >
         {foot.map((footrest)=>(<Footer key={footrest.id} tel={footrest.tel} localisation={footrest.localisation} email={footrest.email} sujet={footrest.sujet}/>))}
    </div>
  </>
  )
}

