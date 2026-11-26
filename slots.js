
const totalSlots = 10;
let slots = new Array(totalSlots).fill(false);

function allocateSlot() {
    for (let i = 0; i < totalSlots; i++) {
        if (!slots[i]) {
            slots[i] = true;
            return i + 1;
        }
    }
    return -1;
}

console.log("Allocated slot:", allocateSlot());

