import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { movingIcon, stoppedIcon, offlineIcon } from "./vehicleIcons";
import dayjs from "dayjs";
import { useEffect, useRef } from "react";

function FlyToVehicle({ vehicle }) {
  const map = useMap();

  useEffect(() => {
    if(vehicle){
      map.flyTo([vehicle.latitude, vehicle.longitude], 15, { duration:1.5 });
    }
  }, [vehicle]);

  return null;
}

function getIcon(v){
  if(!v.speed || v.speed === 0) return stoppedIcon;

  const last = dayjs(v.created_at);
  const diff = dayjs().diff(last,"minute");

  if(diff > 5) return offlineIcon;
  return movingIcon;
}

export default function MapView({ vehicles, selected }) {

  const center = vehicles.length
    ? [vehicles[0].latitude, vehicles[0].longitude]
    : [20.5937, 78.9629];

  return (
    <MapContainer center={center} zoom={5} style={{ height:"100vh" }}>

      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      />

      <FlyToVehicle vehicle={selected} />

      {vehicles.map(v => (
        <Marker
          key={v.imei}
          position={[v.latitude, v.longitude]}
          icon={getIcon(v)}
        >
          <Popup minWidth={220}>
            <div style={{fontFamily:"sans-serif"}}>
              <h3 style={{margin:"4px 0"}}>🚚 Vehicle</h3>

              <div style={{fontSize:14,lineHeight:1.6}}>
                <b>IMEI:</b> {v.imei}<br/>
                <b>Speed:</b> {v.speed || 0} km/h<br/>
                <b>Lat:</b> {v.latitude.toFixed(5)}<br/>
                <b>Lng:</b> {v.longitude.toFixed(5)}<br/>
                <b>Last Update:</b><br/>
                {dayjs(v.created_at).format("HH:mm:ss DD MMM")}
              </div>

              <div style={{
                marginTop:8,
                padding:"6px 8px",
                borderRadius:6,
                background:"#1f2937",
                color:"#fff",
                textAlign:"center",
                fontWeight:"bold"
              }}>
                {getIcon(v)===movingIcon?"MOVING":
                 getIcon(v)===stoppedIcon?"STOPPED":"OFFLINE"}
              </div>
            </div>
          </Popup>
        </Marker>
      ))}

    </MapContainer>
  );
}