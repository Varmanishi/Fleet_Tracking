import { useEffect, useState } from "react";
import api from "./api";
import socket from "./socket";
import MapView from "./components/MapView";
import VehicleList from "./components/VehicleList";

function App() {

  const [vehicles,setVehicles] = useState([]);
  const [selected,setSelected] = useState(null);

  useEffect(()=>{
    api.get("http://localhost:3000/api/vehicles")
      .then(res=>setVehicles(res.data))
      .catch(err=>console.error("API error:",err));
  },[]);


  useEffect(()=>{

    function handleLive(vehicle){

      setVehicles(prev => {

        const exists = prev.find(v => v.imei === vehicle.imei);

        let updated;

        if(exists){
          updated = prev.map(v =>
            v.imei === vehicle.imei ? {...v,...vehicle} : v
          );
        }else{
          updated = [...prev, vehicle];
        }

        if(selected && selected.imei === vehicle.imei){
          setSelected({...selected,...vehicle});
        }

        return updated;
      });
    }

    socket.on("vehicle_live", handleLive);
    return () => socket.off("vehicle_live", handleLive);

  },[selected]);


  return (
    <div style={{display:"flex",gap:'1px'}}>

      <VehicleList
        vehicles={vehicles}
        onSelect={(v)=>setSelected(v)}
      />

      <div style={{flex:1, gap:'5px'}}>
        <MapView
          vehicles={vehicles}
          selected={selected}
        />
      </div>

    </div>
  );
}

export default App;