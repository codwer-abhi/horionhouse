export const roomPricing = [
  { id: 'deluxe', name: 'Deluxe', displayName: 'Deluxe Room', category: 'Guest room', description: 'A calm, considered room for restful stays, unhurried mornings, and easy evenings.', price: 5000, imageKey: 'room' },
  { id: 'suite', name: 'Suite', displayName: 'Suite Room', category: 'Signature suite', description: 'A generous retreat shaped by light, proportion, and considered detail.', price: 7500, imageKey: 'suite' },
  { id: 'deluxe-single', name: 'Deluxe Single', displayName: 'Deluxe Single', category: 'Single occupancy', description: 'Thoughtful comfort with everything you need for a beautifully simple stay.', price: 4500, imageKey: 'room' },
  { id: 'deluxe-double', name: 'Deluxe Double', displayName: 'Deluxe Double', category: 'Double occupancy', description: 'A warm, restorative room designed for sharing the slower rhythm of the house.', price: 5000, imageKey: 'room' },
  { id: 'suite-single', name: 'Suite Single', displayName: 'Suite Single', category: 'Single occupancy', description: 'A considered suite experience for one, with room to settle into your own rhythm.', price: 7000, imageKey: 'suite' },
  { id: 'suite-double', name: 'Suite Double', displayName: 'Suite Double', category: 'Double occupancy', description: 'A spacious suite for two, composed for memorable stays and meaningful pauses.', price: 7500, imageKey: 'suite' },
  { id: 'extra-person', name: 'Extra Person', displayName: 'Extra Person', category: 'Additional guest', description: 'A clear, separate rate for adding one more person to your stay.', price: 1500, imageKey: 'room' },
];

export const formatInr = (amount) => `₹${amount.toLocaleString('en-IN')}`;
