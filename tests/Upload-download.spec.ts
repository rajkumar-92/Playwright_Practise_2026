import { test, expect } from '@playwright/test';
import ExcelJS from 'exceljs';

test('Upload download excel validations', async ({ page }) => {

    const textSearch = 'Mango';
    const updateValue = '500';

    const filePath = 'C:/Users/masad/Downloads/download.xlsx';

    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");

    // Step 1: Wait for download
    const downloadPromise = page.waitForEvent('download');

    // Step 2: Click Download button
    await page.getByRole('button', { name: 'Download' }).click();

    // Step 3: Get downloaded file
    const download = await downloadPromise;

    // Step 4: Save downloaded file with .xlsx extension
    await download.saveAs(filePath);

    console.log('Downloaded file saved at:', filePath);

    // Step 5: Update Excel file
    writeExcelTest(textSearch, updateValue, { rowChange: 0, colChange: 2 }, filePath);

    // Step 6: Upload updated Excel file
    await page.locator('#fileinput').setInputFiles(filePath);

    // Step 7: Validate updated value
    const desiredRow = page.getByRole('row').filter({
        hasText: textSearch
    });

    await expect(
        desiredRow.locator("#cell-4-undefined")
    ).toContainText(updateValue);

});
async function writeExcelTest(
    searchText: string,
    replaceText: string,
    change: any,
    filePath: string
) {
    const workBook = new ExcelJS.Workbook();

    await workBook.xlsx.readFile(filePath);

    const workSheet = workBook.getWorksheet('Sheet1');

    if (!workSheet) {
        throw new Error('Worksheet Sheet1 not found');
    }

    const output = await readExcel(workSheet, searchText);

    if (output.row === -1 || output.col === -1) {
        throw new Error(`Search text ${searchText} not found in Excel`);
    }

    const cell = workSheet.getCell(
        output.row + change.rowChange,
        output.col + change.colChange
    );

    cell.value = replaceText;

    await workBook.xlsx.writeFile(filePath);

    console.log('Excel file updated successfully');
}

async function readExcel(workSheet: ExcelJS.Worksheet, searchText: string) {

    let output = { row: -1, col: -1 };

    workSheet.eachRow((row, rowNumber) => {

        row.eachCell((cell, colNumber) => {

            if (cell.value === searchText) {
                output.row = rowNumber;
                output.col = colNumber;
            }

        });

    });

    return output;
}