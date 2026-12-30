// City module: New York. World frame is metres, +x east, +z south, origin mid-Hudson off W 44th St.
export default {
  id: 'nyc',
  name: 'New York City',
  pack: 'data/nyc.pak',
  area: {
    start: { x: -330, y: 190, z: 4300, heading: 0.12 },
    centre: { x: 0, z: -600 },
    limits: [-5200, 5600, -8600, 11200],
    floor: 22,
    ceiling: 1300,
  },
  // Postcards: fly past with a clear view and the crew takes a picture
  landmarks: [
    { id: 'liberty', name: 'Statue of Liberty', x: -2699, y: 90, z: 7867 },
    { id: 'governors', name: 'Governors Island', x: -362, y: 20, z: 7834 },
    { id: 'brooklyn', name: 'Brooklyn Bridge', x: 1317, y: 60, z: 5990 },
    { id: 'manhattan', name: 'Manhattan Bridge', x: 1832, y: 60, z: 5834 },
    { id: 'williamsburg', name: 'Williamsburg Bridge', x: 3384, y: 60, z: 5156 },
    { id: 'flatiron', name: 'Flatiron', x: 1925, y: 70, z: 2101 },
    { id: 'empire', name: 'Empire State Building', x: 2262, y: 330, z: 1290 },
    { id: 'chrysler', name: 'Chrysler Building', x: 3123, y: 260, z: 934 },
    { id: 'times', name: 'Times Square', x: 2279, y: 120, z: 223 },
    { id: 'yards', name: 'Hudson Yards', x: 971, y: 260, z: 690 },
    { id: 'intrepid', name: 'The Intrepid', x: 1089, y: 15, z: -499 },
    { id: 'island', name: 'Little Island', x: 212, y: 15, z: 2001 },
    { id: 'un', name: 'United Nations', x: 3755, y: 110, z: 1234 },
    { id: 'queensboro', name: 'Queensboro Bridge', x: 4894, y: 70, z: 368 },
    { id: 'park', name: 'Central Park', x: 3924, y: 20, z: -2499 },
    { id: 'riverside', name: 'Riverside', x: 4169, y: 60, z: -5932 },
  ],
  // Tall, exposed points that attract lightning.
  strikePoints: [
    { name: 'Empire State Building', x: 2262, y: 455, z: 1290 },
    { name: 'One World Trade Center', x: -58, y: 543, z: 5223 },
    { name: '30 Hudson Yards', x: 1003, y: 398, z: 678 },
  ],
};
