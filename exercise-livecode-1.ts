function getValues(arr: number[]) {
    const sorted = [...arr].sort((a, b) => a - b);
    const lowest = sorted[0];
    const highest = sorted[sorted.length - 1];
    const avarage = arr.reduce((a, b) => a + b, 0) / arr.length;
    // selain reduce gunakan looping for do while atau for of untuk menghitung total dan rata-rata

    return {
        lowest,
        highest,
        avarage
    }
}

    console.log("No. 1:", getValues([12, 5, 23, 18, 4, 45, 32]));

console.log("       ==========================================");

function getValuesWithoutSort(arr: number[]) {
    let lowest = arr[0];
    let highest = arr[0];
    let total = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < lowest) {
            lowest = arr[i];
        }
        if (arr[i] > highest) {
            highest = arr[i];
        }
        total += arr[i];
    }

    const average = total / arr.length;

    return {
        lowest,
        highest,
        average
    };
}

console.log("       tanpa sort", getValuesWithoutSort([12, 5, 23, 18, 4, 45, 32]));

console.log("==========================================");

function combineWords(arr: string[]): string {
    if (arr.length <= 1) {
        return arr.join("");
    }
    return arr.slice(0, -1).join(", ") + " and " + arr[arr.length - 1];
}

console.log("No. 2", combineWords(["apple", "banana", "cherry", "date"]));

console.log("==========================================");

function secondSmallest(arr: number[]): number {
    const sorted = [...arr].sort((a, b) => a - b);
    return sorted[1];
}

console.log("No. 3", secondSmallest([5, 3, 1, 7, 2, 6]));