// The old code leaves "Call us to arrange delivery" showing after the
// parcel is out for delivery.
function describeParcel(parcel) {
  return {
    status: parcel.held ? "Held at depot" : "Out for delivery",
    advice: parcel.held ? "Call us to arrange delivery" : "No action needed",
  };
}

console.log(describeParcel({ held: true }));
console.log(describeParcel({ held: false }));
