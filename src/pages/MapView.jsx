import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast, Toaster } from 'react-hot-toast';
import MapContainer from '../components/Map/MapContainer';
import IntersectionMarker from '../components/Map/IntersectionMarker';
import DetailPopup from '../components/Map/DetailPopup';
import Legend from '../components/Map/Legend';
import FilterPanel from '../components/Map/FilterPanel';
import TrafficDots from '../components/Map/TrafficDots';
import {
  generateIntersections,
  updateVehicleCount,
  cycleSignalState,
  filterIntersections,
  searchIntersections,
  getStatusFromVehicles
} from '../utils/mapHelpers';

const MapView = () => {
  // State management
  const [intersections, setIntersections] = useState([]);
  const [selectedIntersection, setSelectedIntersection] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [showEmergency, setShowEmergency] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [highlightedId, setHighlightedId] = useState(null);

  // Initialize intersections
  useEffect(() => {
    const initial = generateIntersections();
    setIntersections(initial);
  }, []);

  // Update intersection data every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIntersections(prev => prev.map(intersection => {
        const newVehicles = updateVehicleCount(intersection.vehicles);
        const oldStatus = getStatusFromVehicles(intersection.vehicles);
        const newStatus = getStatusFromVehicles(newVehicles);
        
        // Show toast for status changes
        if (oldStatus !== newStatus && newStatus === 'red') {
          toast.error(`${intersection.name} is now congested!`, {
            duration: 3000,
            icon: '🚨'
          });
          setHighlightedId(intersection.id);
          setTimeout(() => setHighlightedId(null), 3000);
        }
        
        return {
          ...intersection,
          vehicles: newVehicles
        };
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Cycle signal states every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIntersections(prev => prev.map(intersection => ({
        ...intersection,
        signalState: cycleSignalState(intersection.signalState)
      })));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  // Zoom controls
  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.2, 2));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.2, 0.5));
  };

  // Marker click handler
  const handleMarkerClick = (intersection) => {
    setSelectedIntersection(intersection);
  };

  // Override signal handler
  const handleOverride = (id) => {
    setIntersections(prev => prev.map(intersection =>
      intersection.id === id
        ? { ...intersection, signalState: 'green', vehicles: Math.max(0, intersection.vehicles - 20) }
        : intersection
    ));
    toast.success('Signal override activated for 60 seconds', {
      duration: 3000,
      icon: '✅'
    });
  };

  // Filter and search intersections
  const filteredIntersections = searchIntersections(
    filterIntersections(intersections, filter),
    searchQuery
  );

  return (
    <div className="relative w-full h-[calc(100vh-8rem)]">
      <Toaster position="top-center" />
      
      {/* Map Container */}
      <MapContainer
        zoom={zoom}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        isOnline={isOnline}
      >
        {/* Traffic Dots Animation */}
        <TrafficDots />

        {/* Intersection Markers */}
        {filteredIntersections.map((intersection, index) => (
          <IntersectionMarker
            key={intersection.id}
            intersection={intersection}
            index={index}
            onClick={handleMarkerClick}
            isHighlighted={highlightedId === intersection.id}
          />
        ))}
      </MapContainer>

      {/* Filter Panel */}
      <FilterPanel
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filter={filter}
        onFilterChange={setFilter}
        showEmergency={showEmergency}
        onEmergencyToggle={setShowEmergency}
      />

      {/* Legend */}
      <Legend />

      {/* Detail Popup */}
      {selectedIntersection && (
        <DetailPopup
          intersection={selectedIntersection}
          onClose={() => setSelectedIntersection(null)}
          onOverride={handleOverride}
        />
      )}
    </div>
  );
};

export default MapView;
