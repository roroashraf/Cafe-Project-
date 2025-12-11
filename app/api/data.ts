export let queue: string[] = [];
let _totalTables = 20;
let _occupiedTables = 18;

// getters
export function getTotalTables() {
  return _totalTables;
}

export function getOccupiedTables() {
  return _occupiedTables;
}

export function getQueue() {
  return queue;
}

// setters
export function setTotalTables(val: number) {
  _totalTables = val;
}

export function setOccupiedTables(val: number) {
  _occupiedTables = val;
}

export function addToQueue(id: string) {
  queue.push(id);
  return id;
}

export function removeFromQueue() {
  return queue.shift();
}

