function mostSoldItem(items) {
  let maxSold = 0;
  let mostSold = "";

  for (let item in items) {
    if (items[item] > maxSold) {
      maxSold = items[item];
      mostSold = item;
    }
  }
  return mostSold;
}
console.log(mostSoldItem({ phones: 300, laptops: 450, tablets: 250, watches: 100 }));
 