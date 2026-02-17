/*
  Implement a function `calculateTotalSpentByCategory` which takes a list of transactions as parameter
  and return a list of objects where each object is unique category-wise and has total price spent as its value.
  Transaction - an object like { itemName, category, price, timestamp }.
  Output - [{ category1 - total_amount_spent_on_category1 }, { category2 - total_amount_spent_on_category2 }]

  Once you've implemented the logic, test your code by running
  - `npm run test-expenditure-analysis`
*/

function calculateTotalSpentByCategory(transactions) {
  let result = []

  for (let i = 0; i < transactions.length; i++) {
    if (result[i].category) {
      transactions[i].category += transactions.price

    }
  }
  

    return [];
}

  calculateTotalSpentByCategory([{ itemName: "burger", category: "food", price: 40, timestamp: "1:12"}, { itemName: "burger", category: "seed", price: 40, timestamp: "1:12"}, { itemName: "sr", category: "clothing", price: 40, timestamp: "1:12"}])

module.exports = calculateTotalSpentByCategory;