function processData(data) {
  console.log(data)

  const results = [];

  for (let i = 0; i < 1000000; i++) {
    //console.log(i)
    let result = 0;
    for (let j = 0; j < 1000; j++) {
      result += j;
      console.log(j)
    }
    results.push(result);
  }

  return results;
}