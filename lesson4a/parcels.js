const parcels = [
  { id: 5, town: "Ely" },
  { id: 9, town: "York" },
];

const describeParcel = (list, id) => {
  const parcel = list.find((p) => p.id === id);
  if (!parcel) return "No such parcel";
  return parcel.id + ": " + parcel.town;
};

const ahead = (list, id) => {
  const spot = list.findIndex((p) => p.id === id);
  return spot === -1 ? null : spot;
};

console.log(describeParcel(parcels, 9));
console.log(describeParcel(parcels, 2));
console.log(ahead(parcels, 5));
console.log(ahead(parcels, 9));
console.log(ahead(parcels, 2));
