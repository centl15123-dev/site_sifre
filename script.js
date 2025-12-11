// Rakam → Sembol karşılıkları
const mapEncode = {
    "0": "@",
    "1": "#",
    "2": "$",
    "3": "%",
    "4": "&",
    "5": "*",
    "6": "!",
    "7": "?",
    "8": "+",
    "9": "="
};

// Sembol → Rakam karşılıkları (tersi)
const mapDecode = {};
for (let key in mapEncode) {
    mapDecode[mapEncode[key]] = key;
}

// Şifreleme (rakamları sembole çevir, araya * koy)
function encrypt(text) {
    let result = "";

    for (let char of text) {
        if (mapEncode[char] !== undefined) {
            result += mapEncode[char]; // rakamsa sembole çevir
        } else {
            result += char; // değilse aynen bırak
        }
        result += "*"; // her karakter arasına * koy
    }

    return result.slice(0, -1); // son * işaretini sil
}

// Çözme (sembolleri rakama çevir)
function decrypt(text) {
    let parts = text.split("*");
    let result = "";

    for (let p of parts) {
        if (mapDecode[p] !== undefined) {
            result += mapDecode[p]; // sembolse rakama çevir
        } else {
            result += p; // değilse aynen bırak
        }
    }

    return result;
}

// Butonlar
document.getElementById("encryptBtn").addEventListener("click", () => {
    const input = document.getElementById("inputText").value;
    document.getElementById("outputText").value = encrypt(input);
});

document.getElementById("decryptBtn").addEventListener("click", () => {
    const input = document.getElementById("inputText").value;
    document.getElementById("outputText").value = decrypt(input);
});

