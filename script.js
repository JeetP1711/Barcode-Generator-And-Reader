// Generate Barcode
function generateBarcode() {
  const text = document.getElementById("barcodeText").value;

  if (!text) {
    alert("Please enter text");
    return;
  }

  JsBarcode("#barcode", text, {
    format: "CODE128",
    displayValue: true,
    lineColor: "#000",
    width: 2,
    height: 100
  });
}


// Download Barcode
function downloadBarcode() {
  const svg = document.getElementById("barcode");
  const serializer = new XMLSerializer();
  const svgBlob = new Blob([serializer.serializeToString(svg)], {
    type: "image/svg+xml"
  });

  const url = URL.createObjectURL(svgBlob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "barcode.svg";
  a.click();
  URL.revokeObjectURL(url);
}

// Read Barcode
function readBarcode(input) {
  const file = input.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onload = function () {
    Quagga.decodeSingle(
      {
        src: reader.result,
        numOfWorkers: 0,
        locate: true, // 🔥 VERY IMPORTANT
        inputStream: {
          size: 800
        },
        decoder: {
          readers: [
            "code_128_reader",
            "ean_reader",
            "ean_8_reader",
            "upc_reader"
          ]
        }
      },
      function (result) {
        if (result && result.codeResult) {
          document.getElementById("result").innerText =
            "Result: " + result.codeResult.code;
        } else {
          document.getElementById("result").innerText =
            "Result: Not detected ❌ (Try clearer image)";
        }
      }
    );
  };

  reader.readAsDataURL(file);
}
