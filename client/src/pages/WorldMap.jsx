import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, ZoomControl } from 'react-leaflet';
import { dashboardAPI } from '../services/api';
import 'leaflet/dist/leaflet.css';
import './WorldMap.css';

const DEMO_HOTSPOTS = [
  { id:'1', name:'Russia-Ukraine War', countries:['Russia','Ukraine'], region:'Europe', type:'war', status:'active', severity:10, summary:'Full-scale invasion, largest armed conflict in Europe since WWII.', position:[48.37,31.16] },
  { id:'2', name:'Israel-Palestine Conflict', countries:['Israel','Palestine'], region:'Middle East', type:'war', status:'active', severity:10, summary:'Major military operations in Gaza following Oct 7 attacks.', position:[31.35,34.30] },
  { id:'3', name:'Sudan Civil War', countries:['Sudan'], region:'Africa', type:'civil-war', status:'active', severity:9, summary:'SAF vs RSF - worst humanitarian crisis globally.', position:[15.50,32.53] },
  { id:'4', name:'Taiwan Strait Tensions', countries:['China','Taiwan'], region:'East Asia', type:'cold-conflict', status:'escalating', severity:8, summary:'Military posturing over Taiwan sovereignty.', position:[23.69,120.96] },
  { id:'5', name:'Myanmar Civil War', countries:['Myanmar'], region:'Southeast Asia', type:'civil-war', status:'active', severity:8, summary:'Armed resistance against military junta.', position:[19.76,96.07] },
  { id:'6', name:'Yemen Conflict', countries:['Yemen','Saudi Arabia'], region:'Middle East', type:'proxy-war', status:'active', severity:8, summary:'Multi-sided civil war with Houthi forces.', position:[15.55,48.51] },
  { id:'7', name:'India-Pakistan Tensions', countries:['India','Pakistan'], region:'South Asia', type:'territorial-dispute', status:'active', severity:7, summary:'Nuclear-armed neighbors with periodic escalation.', position:[34.08,74.79] },
  { id:'8', name:'North Korea Nuclear', countries:['North Korea'], region:'East Asia', type:'cold-conflict', status:'active', severity:8, summary:'Continued nuclear weapons and ICBM development.', position:[39.03,125.75] },
  { id:'9', name:'South China Sea', countries:['China','Philippines','Vietnam'], region:'Southeast Asia', type:'territorial-dispute', status:'escalating', severity:7, summary:'Territorial disputes involving multiple nations.', position:[12.0,114.0] },
  { id:'10', name:'Iran Nuclear Standoff', countries:['Iran','US','Israel'], region:'Middle East', type:'cold-conflict', status:'escalating', severity:8, summary:'Collapsed JCPOA, enrichment escalation.', position:[32.42,53.68] },
  { id:'11', name:'Sahel Insurgency', countries:['Mali','Niger','Burkina Faso'], region:'Africa', type:'insurgency', status:'active', severity:7, summary:'Jihadist and separatist conflicts across Sahel.', position:[14.0,0.0] },
  { id:'12', name:'Ethiopia Post-War', countries:['Ethiopia'], region:'Africa', type:'cold-conflict', status:'de-escalating', severity:6, summary:'Post-Tigray war tensions and instability.', position:[13.49,39.47] },
];

function getSeverityColor(severity) {
  if (severity >= 9) return '#ef4444';
  if (severity >= 7) return '#f59e0b';
  if (severity >= 5) return '#3b82f6';
  return '#10b981';
}

function getStatusIcon(status) {
  switch(status) {
    case 'escalating': return '🔺';
    case 'active': return '🔴';
    case 'de-escalating': return '🟡';
    case 'frozen': return '🔵';
    case 'resolved': return '🟢';
    default: return '⚪';
  }
}

export default function WorldMap() {
  const [hotspots, setHotspots] = useState(DEMO_HOTSPOTS);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    dashboardAPI.getHotspots().then(r => { if (r.data?.data?.length) setHotspots(r.data.data); }).catch(() => {});
  }, []);

  return (
    <div className="map-page">
      <div className="map-header">
        <h1 className="page-title">Global Conflict Map</h1>
        <p className="page-subtitle">{hotspots.length} active hotspots worldwide</p>
      </div>

      <div className="map-container">
        <MapContainer center={[20, 30]} zoom={2.5} zoomControl={false} style={{ height: '100%', width: '100%' }}
          maxBounds={[[-85,-180],[85,180]]} minZoom={2}>
          <ZoomControl position="bottomright" />
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          />
          {hotspots.map((h) => (
            <CircleMarker key={h.id} center={h.position}
              radius={Math.max(8, h.severity * 2.5)}
              pathOptions={{
                color: getSeverityColor(h.severity),
                fillColor: getSeverityColor(h.severity),
                fillOpacity: 0.35, weight: 2, opacity: 0.8,
              }}
              eventHandlers={{ click: () => setSelected(h) }}>
              <Popup className="custom-popup">
                <div className="popup-content">
                  <h3>{getStatusIcon(h.status)} {h.name}</h3>
                  <div className="popup-meta">
                    <span className={`badge badge-${h.severity >= 9 ? 'red' : h.severity >= 7 ? 'amber' : 'blue'}`}>
                      Severity: {h.severity}/10
                    </span>
                    <span className="badge badge-purple">{h.type}</span>
                  </div>
                  <p>{h.summary}</p>
                  <div className="popup-countries">
                    <strong>Involved:</strong> {h.countries.join(', ')}
                  </div>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>

      <div className="map-legend glass-card">
        <h4>Severity Legend</h4>
        <div className="legend-items">
          <span><span className="legend-circle" style={{background:'#ef4444'}} /> Critical (9-10)</span>
          <span><span className="legend-circle" style={{background:'#f59e0b'}} /> High (7-8)</span>
          <span><span className="legend-circle" style={{background:'#3b82f6'}} /> Moderate (5-6)</span>
          <span><span className="legend-circle" style={{background:'#10b981'}} /> Low (1-4)</span>
        </div>
      </div>
    </div>
  );
}
