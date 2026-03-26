export {};

interface SortStrategy {
  sort(data: number[]): number[];
}

class BubbleSort implements SortStrategy {
  sort(data: number[]): number[] {
    const arr = [...data];
    for (let i = 0; i < arr.length; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (arr[j] > arr[j + 1]) [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
    console.log("[BubbleSort] 排序完成");
    return arr;
  }
}

class QuickSort implements SortStrategy {
  sort(data: number[]): number[] {
    const quick = (a: number[]): number[] => {
      if (a.length <= 1) return a;
      const pivot = a[0];
      return [
        ...quick(a.slice(1).filter((x) => x <= pivot)),
        pivot,
        ...quick(a.slice(1).filter((x) => x > pivot)),
      ];
    };
    const result = quick([...data]);
    console.log("[QuickSort] 排序完成");
    return result;
  }
}

class NativeSort implements SortStrategy {
  sort(data: number[]): number[] {
    const result = [...data].sort((a, b) => a - b);
    console.log("[NativeSort] 排序完成");
    return result;
  }
}

class Sorter {
  constructor(private strategy: SortStrategy) {}

  setStrategy(strategy: SortStrategy) {
    this.strategy = strategy;
  }

  sort(data: number[]): number[] {
    return this.strategy.sort(data);
  }
}

const sorter = new Sorter(new BubbleSort());
console.log(sorter.sort([5, 2, 8, 1, 9]));

sorter.setStrategy(new QuickSort());
console.log(sorter.sort([5, 2, 8, 1, 9]));

sorter.setStrategy(new NativeSort());
console.log(sorter.sort([5, 2, 8, 1, 9]));
