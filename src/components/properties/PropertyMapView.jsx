import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { formatIndianPrice } from '../../utils/currencyFormatter';

export default function PropertyMapView({ properties }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const defaultCenter = properties.length > 0 && properties[0].coordinates
      ? properties[0].coordinates
      : [19.0760, 72.8777];

    const map = L.map(mapContainerRef.current).setView(defaultCenter, properties.length === 1 ? 14 : 6);
    mapInstanceRef.current = map;

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(map);

    const markersGroup = L.featureGroup();

    properties.forEach(prop => {
      if (prop.coordinates && Array.isArray(prop.coordinates)) {
        const isRent = prop.purpose === 'Rent' || prop.purpose === 'PG-Co-living';
        const priceLabel = formatIndianPrice(prop.price, isRent);

        const customIcon = L.divIcon({
          className: 'indstate-map-pin',
          html: `
            <div style="
              background: var(--navy);
              color: white;
              font-family: var(--font-body);
              font-size: 11.5px;
              font-weight: 600;
              padding: 4px 8px;
              border-radius: 6px;
              border: 1.5px solid var(--brass);
              box-shadow: var(--shadow-md);
              white-space: nowrap;
              cursor: pointer;
              transform: translate(-50%, -100%);
              display: flex;
              align-items: center;
              gap: 4px;
            ">
              <span>${priceLabel}</span>
              ${prop.isReraVerified ? '<span style="color:var(--brass);font-size:10px">✓ RERA</span>' : ''}
            </div>
          `,
          iconSize: [80, 30],
          iconAnchor: [40, 15]
        });

        const popupContent = `
          <div style="width: 220px; font-family: var(--font-body);">
            <img src="${prop.images?.[0]}" alt="${prop.title}" style="width: 100%; height: 120px; object-fit: cover; border-radius: 6px; margin-bottom: 8px;" />
            <div style="font-size: 11px; font-weight: 600; color: var(--brass);">${prop.purpose}</div>
            <div style="font-family: var(--font-display); font-size: 14px; font-weight: 600; color: var(--navy); line-height: 1.35; margin-bottom: 4px;">${prop.title}</div>
            <div style="font-size: 11.5px; color: var(--text-muted); margin-bottom: 6px;">${prop.locality}, ${prop.city}</div>
            <div style="font-family: var(--font-display); font-size: 16px; font-weight: 600; color: var(--brass); margin-bottom: 8px;">${priceLabel}</div>
            <a href="/property/${prop.id}" style="display: block; background: var(--navy); color: white; text-align: center; padding: 7px 0; border-radius: 6px; font-size: 12px; font-weight: 500; text-decoration: none;">View Full Details</a>
          </div>
        `;

        const marker = L.marker(prop.coordinates, { icon: customIcon })
          .bindPopup(popupContent);

        marker.addTo(markersGroup);
      }
    });

    markersGroup.addTo(map);

    if (properties.length > 1) {
      try {
        map.fitBounds(markersGroup.getBounds(), { padding: [40, 40] });
      } catch (e) {
        console.error(e);
      }
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [properties]);

  return (
    <div
      style={{
        position: 'relative',
        height: '650px',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-md)'
      }}
    >
      <div ref={mapContainerRef} style={{ width: '100%', height: '100%' }} />
      <div
        style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          background: 'var(--white)',
          border: '1px solid var(--border-color)',
          borderLeft: '2.5px solid var(--brass)',
          padding: '8px 14px',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-sm)',
          zIndex: 1000,
          fontSize: '12.5px',
          fontWeight: 600,
          color: 'var(--navy)'
        }}
      >
        Showing {properties.length} Properties on Indian Map
      </div>
    </div>
  );
}
