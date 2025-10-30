export interface RoutePoint {
    latitude: number;
    longitude: number;
    timestamp: string;
}

export interface VehicleState {
    isPlaying: boolean;
    currentIndex: number;
    currentPosition: RoutePoint;
    speed: number;
}