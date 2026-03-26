export {};

function sort(data: number[], strategy: string): number[] {
  if (strategy === "bubble") {
    const arr = [...data];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (arr[j] > arr[j + 1]) [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
    console.log("[BubbleSort] 排序完成");
    return arr;
  } else if (strategy === "quick") {
    const arr = [...data];
    const quick = (a: number[]): number[] => {
      if (a.length <= 1) return a;
      const pivot = a[0];
      return [
        ...quick(a.slice(1).filter((x) => x <= pivot)),
        pivot,
        ...quick(a.slice(1).filter((x) => x > pivot)),
      ];
    };
    const result = quick(arr);
    console.log("[QuickSort] 排序完成");
    return result;
  } else if (strategy === "native") {
    const result = [...data].sort((a, b) => a - b);
    console.log("[NativeSort] 排序完成");
    return result;
  }
  throw new Error(`不支援的排序策略: ${strategy}`);
}

console.log(sort([5, 2, 8, 1, 9], "bubble"));
console.log(sort([5, 2, 8, 1, 9], "quick"));
console.log(sort([5, 2, 8, 1, 9], "native"));

console.log("\nTODO: 用 Strategy 讓 Sorter 可以動態切換排序法而不修改本體。\n");
