import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

/*
  Converts the first page of a PDF into a canvas
  for image-based document processing.
*/
export async function renderPdfToCanvas(pdfFile) {
  const pdf = await pdfjsLib.getDocument(
    URL.createObjectURL(pdfFile)
  ).promise;

  const page = await pdf.getPage(1);
  const viewport = page.getViewport({ scale: 2 });

  const canvas = document.createElement("canvas");
  canvas.width = viewport.width;
  canvas.height = viewport.height;

  await page.render({
    canvasContext: canvas.getContext("2d"),
    viewport,
  }).promise;

  return canvas;
}
