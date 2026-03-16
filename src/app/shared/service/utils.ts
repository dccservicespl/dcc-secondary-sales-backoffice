export function updateOrAddDataByKey<T>(
  dataArray: T[],
  key: keyof T,
  newData: T
) {
  let tempArr = [...dataArray];
  const foundIndex = dataArray.findIndex(
    (entry) => entry[key] === newData[key]
  );
  if (foundIndex === -1) {
    tempArr.push(newData);
  } else {
    tempArr[foundIndex] = newData;
  }

  return tempArr;
}
