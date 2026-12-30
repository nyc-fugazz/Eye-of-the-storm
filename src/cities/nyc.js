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
  // Tall, exposed points that attract lightning.
  strikePoints: [
    { name: 'Empire State Building', x: 2262, y: 455, z: 1290 },
    { name: 'One World Trade Center', x: -58, y: 543, z: 5223 },
    { name: '30 Hudson Yards', x: 1003, y: 398, z: 678 },
  ],
};
