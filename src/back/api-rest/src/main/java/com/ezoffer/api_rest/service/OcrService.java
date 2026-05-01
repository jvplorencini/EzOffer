package com.ezoffer.api_rest.service;

import net.sourceforge.tess4j.ITesseract;
import net.sourceforge.tess4j.Tesseract;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import jakarta.annotation.PostConstruct;

import java.io.File;

@Service
public class OcrService {

    private final ITesseract tesseract = new Tesseract();

    @PostConstruct
    public void init() {

        String os = System.getProperty("os.name").toLowerCase();
        String datapath;

        if (os.contains("win")) {
            // Caminho relativo do projeto (Windows)
            datapath = new File("Tesseract-OCR/tessdata").getAbsolutePath();
        } else {
            // Caminhos padrão no Linux
            File linuxPath1 = new File("/usr/share/tesseract-ocr/5/tessdata");
            File linuxPath2 = new File("/usr/share/tesseract-ocr/tessdata");

            if (linuxPath1.exists()) {
                datapath = linuxPath1.getAbsolutePath();
            } else if (linuxPath2.exists()) {
                datapath = linuxPath2.getAbsolutePath();
            } else {
                throw new RuntimeException(
                        "tessdata não encontrado no Linux. Instale:\n\n" +
                        "sudo apt install tesseract-ocr tesseract-ocr-por\n"
                );
            }
        }

        System.out.println("[TESSERACT] Usando tessdata em: " + datapath);

        tesseract.setDatapath(datapath);
        tesseract.setLanguage("por");
    }

    public String extrairTexto(MultipartFile file) throws Exception {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Arquivo vazio ou nulo");
        }

        File tempFile = File.createTempFile("ocr_", ".jpg");
        try {
            file.transferTo(tempFile);

            System.out.println("[OCR DEBUG] Processando arquivo: " + tempFile.getAbsolutePath());

            String resultado = tesseract.doOCR(tempFile);

            System.out.println(
                    "[OCR DEBUG] Resultado OCR (" + resultado.length() + " chars): " +
                    resultado.substring(0, Math.min(120, resultado.length()))
            );

            return resultado;

        } finally {
            if (tempFile.exists())
                tempFile.delete();
        }
    }
}
