function handleUnionType(value: string | number): void {
  if (typeof value === "string") {
    console.log(`${value.length} ký tự`);
  } else {
    if (value % 2 === 0) {
      console.log("Đây là số chẵn");
    } else {
      console.log("Đây là số lẻ");
    }
  }
}

handleUnionType("demo123"); // output: 7 ký tự
handleUnionType(10);        // output: Đây là số chẵn
handleUnionType(7);         // output: Đây là số lẻ
