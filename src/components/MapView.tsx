import { MapContainer, TileLayer, Marker, Polyline } from 'react-leaflet';
import { LatLng } from 'leaflet';
import { RoutePoint } from '../types/types';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in react-leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
    iconUrl: require('leaflet/dist/images/marker-icon.png'),
    shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

interface MapViewProps {
    currentPosition: RoutePoint;
    routePoints: RoutePoint[];
}

const MapView: React.FC<MapViewProps> = ({ currentPosition, routePoints }) => {
    const positions = routePoints.map(point => [point.latitude, point.longitude] as [number, number]);
    const center: LatLng = new LatLng(currentPosition.latitude, currentPosition.longitude);

    return (
        <MapContainer
            center={center}
            zoom={12}
            style={{ height: '70vh', width: '100%' }}
        >
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <Marker position={[currentPosition.latitude, currentPosition.longitude]} />
            <Polyline positions={positions} color="blue" />
        </MapContainer>
    );
};

export default MapView;