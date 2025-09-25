export const GpsService = {
  getSimulatedCoords: (): { lat: number; lng: number } => {
    // Simular coordenadas dentro de Ecuador continental
    const lat = -1 - Math.random() * 1.5; // -1 a -2.5 aprox
    const lng = -78 - Math.random() * 3; // -78 a -81 aprox
    return { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)) };
  },
};



