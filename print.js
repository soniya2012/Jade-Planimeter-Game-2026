
const JadePrint = {
    printReport(report) {
        const printWindow = window.open("", "_blank");

        if (!printWindow) {
            console.error("Please allow pop-ups to print reports.");
            return;
        }

        const safeReport = JSON.stringify(report, null, 2)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");

        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Jade Game Report</title>
                <style>
                    body {
                        font-family: Arial, sans-serif;
                        padding: 30px;
                        color: #222;
                    }

                    h1 {
                        color: #2563eb;
                    }

                    pre {
                        white-space: pre-wrap;
                        line-height: 1.6;
                    }

                    @media print {
                        button {
                            display: none;
                        }
                    }
                </style>
            </head>
            <body>
                <h1>Jade Planimeter Game Report</h1>
                <pre>${safeReport}</pre>
                <button onclick="window.print()">Print Report</button>
            </body>
            </html>
        `);

        printWindow.document.close();
    }
};

console.log("Jade Print Module Loaded!");
