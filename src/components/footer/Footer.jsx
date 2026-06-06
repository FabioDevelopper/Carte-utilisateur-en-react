import React from 'react'

function Footer({id,tel,localisation,email,sujet}) {
  return (
    <>
      <div className="foot  ">
        <ul>
            <h4 className='' >{sujet}</h4>
            <li>Téléphone:{tel}</li>
            <li>Localisation:{localisation}</li>
            <li>Email:{email}</li>
        </ul>

      </div>

    </>
  )
}

export default Footer