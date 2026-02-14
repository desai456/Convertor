import { PDFDocument, rgb, degrees } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

export const mergePdfs = async (files) => {
    const mergedPdf = await PDFDocument.create();
    for (const file of files) {
        const fileBuffer = fs.readFileSync(file.path);
        const pdf = await PDFDocument.load(fileBuffer);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
    }
    return await mergedPdf.save();
};

export const splitPdf = async (file) => {
    const fileBuffer = fs.readFileSync(file.path);
    const pdfDoc = await PDFDocument.load(fileBuffer);
    const numberOfPages = pdfDoc.getPageCount();

    if (numberOfPages <= 1) throw new Error("PDF has only one page, cannot split.");

    // For simplicity in this demo, we extract the first page. 
    // A full implementation would need range parameters from the request body.
    const newPdf = await PDFDocument.create();
    const [page] = await newPdf.copyPages(pdfDoc, [0]);
    newPdf.addPage(page);
    
    return await newPdf.save();
};

export const rotatePdf = async (file) => {
    const fileBuffer = fs.readFileSync(file.path);
    const pdfDoc = await PDFDocument.load(fileBuffer);
    const pages = pdfDoc.getPages();
    pages.forEach(page => {
        const rotation = page.getRotation();
        page.setRotation(degrees(rotation.angle + 90));
    });
    return await pdfDoc.save();
};

export const compressPdf = async (file) => {
    const fileBuffer = fs.readFileSync(file.path);
    const pdfDoc = await PDFDocument.load(fileBuffer);
    // pdf-lib doesn't support advanced compression, but saving without object streams can sometimes help compatibility or size slightly.
    // Ideally we would use Ghostscript here.
    return await pdfDoc.save({ useObjectStreams: false }); 
};

export const protectPdf = async (file, password) => {
    if (!password) throw new Error("Password required");
    const fileBuffer = fs.readFileSync(file.path);
    const pdfDoc = await PDFDocument.load(fileBuffer);
    return await pdfDoc.save({
        userPassword: password,
        ownerPassword: password,
        permissions: {
            printing: 'highResolution',
            modifying: false,
            copying: false,
            annotating: false,
            fillingForms: false,
            contentAccessibility: false,
            documentAssembly: false,
        },
    });
};

export const unlockPdf = async (file, password) => {
    const fileBuffer = fs.readFileSync(file.path);
    // pdf-lib requires password to load encrypted doc
    const pdfDoc = await PDFDocument.load(fileBuffer, { password });
    // Saving it removes the password if we don't specify one
    return await pdfDoc.save(); 
};

export const watermarkPdf = async (file, text = "CONFIDENTIAL") => {
    const fileBuffer = fs.readFileSync(file.path);
    const pdfDoc = await PDFDocument.load(fileBuffer);
    const pages = pdfDoc.getPages();
    
    pages.forEach(page => {
        const { width, height } = page.getSize();
        page.drawText(text, {
            x: width / 2 - 50,
            y: height / 2,
            size: 50,
            color: rgb(0.95, 0.1, 0.1),
            opacity: 0.3,
            rotate: degrees(45),
        });
    });
    
    return await pdfDoc.save();
};

export const pageNumbersPdf = async (file) => {
    const fileBuffer = fs.readFileSync(file.path);
    const pdfDoc = await PDFDocument.load(fileBuffer);
    const pages = pdfDoc.getPages();
    const totalPages = pdfDoc.getPageCount();

    pages.forEach((page, idx) => {
        const { width } = page.getSize();
        page.drawText(`${idx + 1} / ${totalPages}`, {
            x: width - 50,
            y: 20,
            size: 12,
            color: rgb(0, 0, 0),
        });
    });
    
    return await pdfDoc.save();
};

export const imagesToPdf = async (files) => {
    const pdfDoc = await PDFDocument.create();
    
    for (const file of files) {
        const fileBuffer = fs.readFileSync(file.path);
        const ext = path.extname(file.originalname).toLowerCase();
        
        let image;
        if (ext === '.jpg' || ext === '.jpeg') {
            image = await pdfDoc.embedJpg(fileBuffer);
        } else if (ext === '.png') {
            image = await pdfDoc.embedPng(fileBuffer);
        }
        
        if (image) {
            const page = pdfDoc.addPage([image.width, image.height]);
            page.drawImage(image, {
                x: 0,
                y: 0,
                width: image.width,
                height: image.height,
            });
        }
    }
    
    return await pdfDoc.save();
};

export const removePages = async (file, pagesToRemove = [0]) => {
    // Demo: Removes the first page by default or specific indices
    const fileBuffer = fs.readFileSync(file.path);
    const pdfDoc = await PDFDocument.load(fileBuffer);
    const totalPages = pdfDoc.getPageCount();
    
    if (totalPages <= 1) throw new Error("Cannot remove the only page in key PDF.");

    // We create a new PDF and copy all pages EXCEPT the ones to remove
    const newPdf = await PDFDocument.create();
    const pageIndices = [];
    for (let i = 0; i < totalPages; i++) {
        if (!pagesToRemove.includes(i)) {
            pageIndices.push(i);
        }
    }
    
    if (pageIndices.length > 0) {
        const copiedPages = await newPdf.copyPages(pdfDoc, pageIndices);
        copiedPages.forEach(p => newPdf.addPage(p));
    }

    return await newPdf.save();
};

export const extractPages = async (file, pagesToExtract = [0]) => {
    // Demo: Extracts first page
    const fileBuffer = fs.readFileSync(file.path);
    const pdfDoc = await PDFDocument.load(fileBuffer);
    
    const newPdf = await PDFDocument.create();
    const copiedPages = await newPdf.copyPages(pdfDoc, pagesToExtract);
    copiedPages.forEach(p => newPdf.addPage(p));
    
    return await newPdf.save();
};
