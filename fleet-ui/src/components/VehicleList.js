import { useState } from "react";
import dayjs from "dayjs";

function getStatus(v){
  if(!v.created_at) return "Online";

  const diff = dayjs().diff(dayjs(v.created_at),"minute");

  if(diff > 5) return "Online";
  if(!v.speed || v.speed === 0) return "Idle";
  return "Moving";
}

function statusColor(status){
  if(status==="Moving") return "#22c55e";
  if(status==="Idle") return "#f59e0b";
  return "#ef4444";
}

export default function VehicleList({ vehicles, onSelect }) {

  const [search,setSearch] = useState("");
  const [active,setActive] = useState(null);

  const filtered = vehicles.filter(v =>
    v.imei.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{
      width:"320px",
      height:"100vh",
      background:"#0f172a",
      color:"#e5e7eb",
      display:"flex",
      flexDirection:"column",
      borderRight:"1px solid #1f2937"
    }}>

      {/* Header */}
      <div style={{
        padding:"14px",
        borderBottom:"1px solid #1f2937"
      }}>
        <h2 style={{margin:0,fontSize:20}}>🚚 Fleet</h2>

        <input
          placeholder="Search IMEI..."
          value={search}
          onChange={e=>setSearch(e.target.value)}
          style={{
            marginTop:10,
            width:"90%",
            padding:"8px",
            borderRadius:6,
            border:"none",
            outline:"none",
            background:"#020617",
            color:"#fff"
          }}
        />
      </div>

      {/* Vehicle List */}
      <div style={{overflowY:"auto",flex:1}}>

        {filtered.map(v => {

          const status = getStatus(v);

          return (
            <div
              key={v.imei}
              onClick={()=>{
                setActive(v.imei);
                onSelect(v);
              }}
              style={{
                padding:"12px",
                borderBottom:"1px solid #1f2937",
                cursor:"pointer",
                background: active===v.imei ? "#1e293b" : "transparent",
                transition:"0.2s"
              }}
            >

              {/* Top Row */}
              <div style={{
                display:"flex",
                justifyContent:"space-between",
                alignItems:"center"
              }}>
                <b style={{fontSize:14}}>{v.imei}</b>

                <span style={{
                  padding:"3px 8px",
                  borderRadius:20,
                  background:statusColor(status),
                  color:"#fff",
                  fontSize:12,
                  fontWeight:"bold"
                }}>
                  {status}
                </span>
              </div>

              {/* Info */}
              <div style={{
                marginTop:6,
                fontSize:12,
                color:"#9ca3af"
              }}>
                Speed: {v.speed || 0} km/h<br/>
                {v.created_at &&
                  <>Updated: {dayjs(v.created_at).format("HH:mm:ss")}</>
                }
              </div>

            </div>
          );
        })}

      </div>
    </div>
  );
}