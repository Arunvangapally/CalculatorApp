import React from 'react';
import 

function ApiHandling() {

  const fetchdata = async ()=>{
    try{
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      const data = response.json();
      console.log(data);
    }catch(error){
      console.log("Error encountered while fetching api data:", error)
    }
  }
  return (
    <div><h1>API Handling</h1><p>This is the API handling component.</p>
    <button onClick={fetchdata}>Api Data</button></div>
  )
}

export default ApiHandling