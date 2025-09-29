const arrayLength = document.getElementById("arrayLength");
const generateArrBtn = document.getElementById("generateArr");
const select = document.getElementById("sortingtype");
const sortingTypeBox = document.getElementById("sortingTypeBox");
const complexityBox = document.getElementById("complexityBox");

// function to change type of sorting

let complexityMap = {
  "Bubble Sort": "O(N²)",
  "Selection Sort": "O(N²)",
  "Quick Sort": "O(N log N)",
  "Merge Sort": "O(N log N)",
  "Heap Sort": "O(N log N)",
};
let complexity = "0(N)";
select.addEventListener("change", () => {
  sortingTypeBox.innerHTML = `<h1 style="margin:20px 0;">You are performing:<br> ${select.value}</h1>`;
  complexity = complexityMap[select.value] || "O(N²)";
});

select.addEventListener("change", () => {
  complexityBox.innerHTML = `<h1 style="margin:20px 0;">Time Complexity <br>${complexity}</h1>`;
});

let arr = [];

function generateBar(arr) {
  const barBox = document.getElementById("barBox");
  barBox.innerHTML = "";
  arr.forEach((value) => {
    const bar = document.createElement("div");

    bar.classList.add("bar"); // this is imp to accse bar in css file
    bar.style.height = `${value * 4}px`;
    bar.innerHTML = `${value}`;
    barBox.appendChild(bar);
  });
}

const array = document.getElementById("array");

function generateArr(length) {
  let randomArr = [];
  for (let i = 0; i < arrayLength.value; i++) {
    randomArr[i] = Math.floor(Math.random() * 100 + 1);
  }
  array.innerHTML = "[ " + randomArr + " ]";

  return randomArr;
}

let currArr = {};
let sortBtn = document.getElementById("sortBtn");

generateArrBtn.addEventListener("click", () => {
  arr = generateArr(arrayLength.value);
  currArr = arr;
  generateBar(arr);
});
let type = bubbleSort;

sortBtn.addEventListener("click", () => {
  // heapSort(currArr);
  let type = `${select.value}`;
  switch (type) {
    case "Heap Sort": {
      heapSort(currArr);
      break;
    }
    case "Merge Sort": {
      mergeSort(currArr);
      break;
    }
    case "Selection Sort": {
      selectionSort(currArr);
      break;
    }
    case "Insertion Sort": {
      insertionSort(currArr);
      break;
    }
    default:{
      bubbleSort(currArr);
    }
    
  }
});

// fn to print size of an array
function showSize(val) {
  document.getElementById("rangeSize").innerText = val;
}

let stepsBox = document.getElementById("stepBox");
let steps = 0;

async function swapBars(arr, i, j) {
  const bars = barBox.children;
  bars[i].style.backgroundColor = "red";
  bars[j].style.backgroundColor = "red";
  await new Promise((res) => setTimeout(res, 500));
  const tempHeight = bars[i].style.height;
  bars[i].style.height = bars[j].style.height;
  bars[j].style.height = tempHeight;
  let temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
  const tempText = bars[i].innerHTML;
  bars[i].innerHTML = bars[j].innerHTML;
  bars[j].innerHTML = tempText;
  steps++;

  // Reset colors
  bars[i].style.backgroundColor = "#6366f1";
  bars[i].style.color = "white";
  bars[j].style.backgroundColor = "#6366f1";

  bars[j].style.color = "white";
  stepsBox.innerHTML = `<h1 style="margin:20px 0;">Total Steps <br>${steps}</h1>`;
}

// bubble

async function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[i]) {
        await swapBars(arr, i, j);
      }
    }
  }
  steps = 0;
}

// heap
async function heapify(arr, n, i) {
  let largest = i;
  let left = 2 * i + 1;
  let right = 2 * i + 2;

  if (left < n && arr[left] > arr[largest]) largest = left;
  if (right < n && arr[right] > arr[largest]) largest = right;

  if (largest !== i) {
    await swapBars(arr, i, largest);
    await heapify(arr, n, largest);
  }
}

async function heapSort(arr) {
  let n = arr.length;

  // build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    await heapify(arr, n, i);
  }

  // extract elements
  for (let i = n - 1; i > 0; i--) {
    await swapBars(arr, 0, i);
    await heapify(arr, i, 0);
  }
  steps = 0;
}

// merge

function highlightBar(index, color = "#6366f1") {
  const bar = barBox.children[index];
  bar.style.backgroundColor = color;
  bar.style.color = "white";
}

async function merge(arr, l, m, r) {
  let left = arr.slice(l, m + 1);
  let right = arr.slice(m + 1, r + 1);

  let i = 0, j = 0, k = l;

  while (i < left.length && j < right.length) {
    // Highlight current bar being updated
    highlightBar(k, "red");

    if (left[i] <= right[j]) {
      arr[k] = left[i++];
    } else {
      arr[k] = right[j++];
    }

    // Update bar height and value
    barBox.children[k].style.height = `${arr[k] * 4}px`;
    barBox.children[k].innerHTML = arr[k];

    steps++;
    stepsBox.innerHTML = `<h1>Total Steps<br>${steps}</h1>`;

    // Pause for visualization
    await new Promise((res) => setTimeout(res, 300));

    // Turn bar blue after step
    highlightBar(k, "#6366f1");

    k++;
  }

  while (i < left.length) {
    arr[k] = left[i++];
    highlightBar(k, "red");
    barBox.children[k].style.height = `${arr[k] * 4}px`;
    barBox.children[k].innerHTML = arr[k];
    steps++;
    await new Promise((res) => setTimeout(res, 300));
    highlightBar(k, "#6366f1");
    k++;
  }

  while (j < right.length) {
    arr[k] = right[j++];
    highlightBar(k, "red");
    barBox.children[k].style.height = `${arr[k] * 4}px`;
    barBox.children[k].innerHTML = arr[k];
    steps++;
    await new Promise((res) => setTimeout(res, 300));
    highlightBar(k, "#6366f1");
    k++;
  }
}

async function mergeSortHelper(arr, l, r) {
  if (l < r) {
    let m = Math.floor((l + r) / 2);
    await mergeSortHelper(arr, l, m);
    await mergeSortHelper(arr, m + 1, r);
    await merge(arr, l, m, r);
  }
}

async function mergeSort(arr) {
  await mergeSortHelper(arr, 0, arr.length - 1);
  steps = 0;
}

//quick
async function partition(arr, low, high) {
  let pivot = arr[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      await swapBars(arr, i, j);
    }
  }
  await swapBars(arr, i + 1, high);
  return i + 1;
}

async function quickSortHelper(arr, low, high) {
  if (low < high) {
    let pi = await partition(arr, low, high);
    await quickSortHelper(arr, low, pi - 1);
    await quickSortHelper(arr, pi + 1, high);
  }
}

async function quickSort(arr) {
  await quickSortHelper(arr, 0, arr.length - 1);
  steps = 0;
}

// insertion
async function insertionSort(arr) {
  let n = arr.length;
  for (let i = 1; i < n; i++) {
    let j = i;
    while (j > 0 && arr[j] < arr[j - 1]) {
      await swapBars(arr, j, j - 1);
      j--;
    }
  }
  steps = 0;
}

//selection
async function selectionSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      await swapBars(arr, i, minIdx);
    }
  }
  steps = 0;
}
